import { SlashCommandBuilder } from "discord.js";
import { getData, saveData } from "../utils/database.js";
import { MessageFlags } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName("addbrangkas")
    .setDescription("Tambah brangkas baru")
    .addStringOption((option) =>
      option.setName("nama").setDescription("Nama brangkas").setRequired(true)
    ),
  async execute(interaction) {
    const nama = interaction.options.getString("nama");
    const db = getData();

    if (db.brangkas.find((b) => b.nama === nama)) {
      return interaction.reply({
        content: "❌ Brangkas sudah ada.",
        flags: MessageFlags.Ephemeral,
      });
    }

    db.brangkas.push({ nama, items: [] });
    saveData(db);

    await interaction.reply(`✅ Brangkas **${nama}** berhasil ditambahkan.`);
  },
};
