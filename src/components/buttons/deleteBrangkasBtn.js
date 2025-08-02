import { StringSelectMenuBuilder, ActionRowBuilder } from "discord.js";
import { getData } from "../../utils/database.js";
import { MessageFlags } from 'discord.js';

export default {
  customId: "deleteBrangkas",
  async execute(interaction) {
    const db = getData();
    if (db.brangkas.length === 0) {
      return interaction.reply({
        content: "Tidak ada brangkas untuk dihapus.",
        flags: MessageFlags.Ephemeral,
      });
    }

    const menu = new StringSelectMenuBuilder()
      .setCustomId("select_delete_brangkas")
      .setPlaceholder("Pilih brangkas untuk dihapus")
      .addOptions(db.brangkas.map((b) => ({ label: b.nama, value: b.nama })));

    await interaction.reply({
      content: "Pilih brangkas yang ingin dihapus:",
      components: [new ActionRowBuilder().addComponents(menu)],
      flags: MessageFlags.Ephemeral,
    });
  },
};
