import { SlashCommandBuilder } from 'discord.js';

export const data = new SlashCommandBuilder().setName('ping').setDescription('Check that the bot is online');

export async function execute(interaction) {
  await interaction.reply(`Pong! Latency: ${Math.round(interaction.client.ws.ping)} ms`);
}
