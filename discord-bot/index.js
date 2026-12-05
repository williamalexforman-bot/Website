import 'dotenv/config';
import { readdir } from 'node:fs/promises';
import { Client, Collection, Events, GatewayIntentBits, MessageFlags } from 'discord.js';

const { DISCORD_TOKEN, GUILD_ID } = process.env;
if (!DISCORD_TOKEN) {
  console.error('DISCORD_TOKEN is missing. Add it to the .env file (see .env.example).');
  process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// Load every file in commands/. Each exports `data` (a SlashCommandBuilder) and `execute(interaction)`.
client.commands = new Collection();
const commandDir = new URL('./commands/', import.meta.url);
for (const file of (await readdir(commandDir)).filter((f) => f.endsWith('.js'))) {
  const command = await import(new URL(file, commandDir));
  if (!command.data || !command.execute) {
    console.warn(`Skipping commands/${file}: it needs to export data and execute.`);
    continue;
  }
  client.commands.set(command.data.name, command);
}

client.once(Events.ClientReady, async (c) => {
  console.log(`Logged in as ${c.user.tag}`);
  // Register slash commands on every start, so a new deploy needs no extra step.
  const body = client.commands.map((cmd) => cmd.data.toJSON());
  try {
    if (GUILD_ID) {
      await c.application.commands.set(body, GUILD_ID);
      console.log(`Registered ${body.length} commands in server ${GUILD_ID}`);
    } else {
      await c.application.commands.set(body);
      console.log(`Registered ${body.length} global commands`);
    }
  } catch (err) {
    console.error('Could not register commands. Is the bot in that server, invited with the applications.commands scope?', err);
  }
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  const command = client.commands.get(interaction.commandName);
  if (!command) return;
  try {
    await command.execute(interaction);
  } catch (err) {
    console.error(`/${interaction.commandName} failed:`, err);
    const reply = { content: 'Something went wrong running that command.', flags: MessageFlags.Ephemeral };
    if (interaction.replied || interaction.deferred) await interaction.followUp(reply).catch(() => {});
    else await interaction.reply(reply).catch(() => {});
  }
});

process.on('unhandledRejection', (err) => console.error('Unhandled error:', err));

client.login(DISCORD_TOKEN);
