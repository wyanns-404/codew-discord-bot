import { withdrawItems, getData } from "../../utils/database.js";
import { EmbedBuilder } from "discord.js";
import { MessageFlags } from 'discord.js';
import { updateBrangkasEmbed, updateBrangkasDetailEmbed } from '../../utils/updateEmbed.js';

export default {
  customIdPrefix: "modal_withdraw_",
  async execute(interaction) {
    const brangkasName = interaction.customId.replace("modal_withdraw_", "");
    const itemsRaw = interaction.fields.getTextInputValue("items_list");
    const keterangan =
      interaction.fields.getTextInputValue("keterangan") ||
      "Tidak ada keterangan";

    const itemsList = [];
    for (const line of itemsRaw.split("\n")) {
      const [nama, qty] = line.split(":").map((v) => v.trim());
      if (!nama || isNaN(qty)) continue;
      itemsList.push({ nama, jumlah: parseInt(qty, 10) });
    }

    if (itemsList.length === 0) {
      return interaction.reply({
        content: "❌ Format salah. Gunakan Nama:Jumlah per baris.",
        flags: MessageFlags.Ephemeral,
      });
    }

    const logs = withdrawItems(
      brangkasName,
      itemsList,
      keterangan,
      interaction.user.tag
    );

    const db = getData();
    const brangkas = db.brangkas.find((b) => b.nama === brangkasName);
    const itemsDesc = brangkas.items
      .map((i) => `• **${i.nama}**: ${i.jumlah}`)
      .join("\n");

    const embed = new EmbedBuilder()
      .setTitle(`📂 Brangkas: ${brangkas.nama}`)
      .setDescription(itemsDesc)
      .setColor(0x2ecc71);

    await updateBrangkasDetailEmbed(interaction.guild);

    await interaction.reply({
      content: `✅ Withdraw berhasil:\n${logs.join("\n")}`,
      embeds: [embed],
      flags: MessageFlags.Ephemeral,
    });

    // Kirim log ke channel log-barang
    const logChannel = interaction.guild.channels.cache.find(
      (ch) => ch.name === "log-barang"
    );
    if (logChannel) {
      logChannel.send(
        `📤 **Withdraw** di ${brangkasName} oleh ${
          interaction.user.tag
        }\n${logs.join("\n")}\n📝 ${keterangan}`
      );
    }
  },
};
