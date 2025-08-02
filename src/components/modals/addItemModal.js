import { addItem } from "../../utils/database.js";
import { MessageFlags } from 'discord.js';
import { updateBrangkasEmbed, updateBrangkasDetailEmbed } from '../../utils/updateEmbed.js';

export default {
  customIdPrefix: "modal_add_item_",
  async execute(interaction) {
    const brangkasName = interaction.customId.replace("modal_add_item_", "");
    const nama = interaction.fields.getTextInputValue("item_name");
    const qty = parseInt(interaction.fields.getTextInputValue("item_qty"));

    if (isNaN(qty) || qty <= 0) {
      return interaction.reply({
        content: "❌ Jumlah harus angka positif.",
        flags: MessageFlags.Ephemeral,
      });
    }

    addItem(brangkasName, nama, qty);

    const channel = interaction.guild.channels.cache.find(
      (ch) => ch.name === "manage-brangkas"
    );
    await updateBrangkasEmbed(channel);
    await updateBrangkasDetailEmbed(interaction.guild);

    await interaction.reply({
      content: `✅ Item ${nama} (${qty}) ditambahkan ke ${brangkasName}.`,
      flags: 64,
    });
  },
};
