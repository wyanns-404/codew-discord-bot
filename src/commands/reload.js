import { SlashCommandBuilder } from "discord.js";
import { loadCommands } from "../handlers/commandHandler.js";
import { MessageFlags } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName("reload")
    .setDescription("Reload semua slash command"),
  async execute(interaction) {
    if (!interaction.member.permissions.has("Administrator")) {
      return interaction.reply({
        content: "❌ Kamu tidak punya izin.",
        flags: MessageFlags.Ephemeral,
      });
    }

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    await loadCommands(interaction.client);
    await interaction.editReply("✅ Semua command berhasil direload.");
  },
};
