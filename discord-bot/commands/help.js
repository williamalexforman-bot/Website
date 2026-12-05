import { EmbedBuilder, MessageFlags, SlashCommandBuilder } from 'discord.js';

export const data = new SlashCommandBuilder().setName('help').setDescription("List the bot's commands");

export async function execute(interaction) {
  const lines = interaction.client.commands.map((cmd) => `**/${cmd.data.name}**: ${cmd.data.description}`);
  const embed = new EmbedBuilder().setTitle('Commands').setDescription(lines.join('\n')).setColor(0x2b6cb0);
  await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
}
