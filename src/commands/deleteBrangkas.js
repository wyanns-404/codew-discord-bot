import { SlashCommandBuilder } from "discord.js";
import { getData, saveData } from "../utils/database.js";
import { MessageFlags } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName("deletebrangkas")
    .setDescription("Hapus brangkas")
    .addStringOption((option) =>
      option.setName("nama").setDescription("Nama brangkas").setRequired(true)
    ),
  async execute(interaction) {
    const nama = interaction.options.getString("nama");
    const db = getData();

    const index = db.brangkas.findIndex((b) => b.nama === nama);
    if (index === -1) {
      return interaction.reply({
        content: "❌ Brangkas tidak ditemukan.",
        flags: MessageFlags.Ephemeral,
      });
    }

    db.brangkas.splice(index, 1);
    saveData(db);

    await interaction.reply(`✅ Brangkas **${nama}** berhasil dihapus.`);
  },
};
