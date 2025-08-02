import { StringSelectMenuBuilder, ActionRowBuilder } from "discord.js";
import { getData } from "../../utils/database.js";
import { MessageFlags } from 'discord.js';

export default {
  customIdPrefix: "deleteItem_",
  async execute(interaction) {
    const brangkasName = interaction.customId.replace("deleteItem_", "");
    const db = getData();
    const brangkas = db.brangkas.find((b) => b.nama === brangkasName);

    if (!brangkas || brangkas.items.length === 0) {
      return interaction.reply({
        content: "Tidak ada item untuk dihapus.",
        flags: MessageFlags.Ephemeral,
      });
    }

    const menu = new StringSelectMenuBuilder()
      .setCustomId(`select_delete_item_${brangkasName}`)
      .setPlaceholder("Pilih item untuk dihapus")
      .addOptions(
        brangkas.items.map((i) => ({ label: i.nama, value: i.nama }))
      );

    await interaction.reply({
      content: "Pilih item yang ingin dihapus:",
      components: [new ActionRowBuilder().addComponents(menu)],
      flags: MessageFlags.Ephemeral,
    });
  },
};
