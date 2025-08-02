import {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} from "discord.js";
import { getData } from "../../utils/database.js";
import { MessageFlags } from 'discord.js';

export default {
  customId: "select_brangkas_detail",
  async execute(interaction) {
    const selected = interaction.values[0];
    const db = getData();
    const brangkas = db.brangkas.find((b) => b.nama === selected);

    if (!brangkas) {
      return interaction.reply({
        content: "❌ Brangkas tidak ditemukan.",
        flags: MessageFlags.Ephemeral,
      });
    }

    const itemsDesc =
      brangkas.items.length > 0
        ? brangkas.items
            .map((item) => `• **${item.nama}**: ${item.jumlah}`)
            .join("\n")
        : "_Belum ada barang di brangkas ini._";

    const embed = new EmbedBuilder()
      .setTitle(`📂 Brangkas: ${brangkas.nama}`)
      .setDescription(itemsDesc)
      .setColor(0x3498db);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`add_item_${brangkas.nama}`)
        .setLabel("➕ Tambah Barang")
        .setStyle(ButtonStyle.Success),
      new ButtonBuilder()
        .setCustomId(`delete_item_${brangkas.nama}`)
        .setLabel("❌ Hapus Barang")
        .setStyle(ButtonStyle.Danger)
    );

    const row2 = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`deposit_${brangkas.nama}`)
        .setLabel("📥 Deposit")
        .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
        .setCustomId(`withdraw_${brangkas.nama}`)
        .setLabel("📤 Withdraw")
        .setStyle(ButtonStyle.Secondary)
    );

    await interaction.reply({
      embeds: [embed],
      components: [row, row2],
      flags: MessageFlags.Ephemeral,
    });
  },
};
