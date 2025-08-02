import { getData, saveData } from "../../utils/database.js";
import { updateBrangkasEmbed, updateBrangkasDetailEmbed } from '../../utils/updateEmbed.js';
import { MessageFlags } from 'discord.js';

export default {
  customId: "modal_add_brangkas",
  async execute(interaction) {
    const nama = interaction.fields.getTextInputValue("brangkas_name");
    const db = getData();

    if (db.brangkas.find((b) => b.nama === nama)) {
      return interaction.reply({
        content: "❌ Brangkas sudah ada.",
        flags: MessageFlags.Ephemeral,
      });
    }

    db.brangkas.push({ nama, items: [] });
    saveData(db);

    const channel = interaction.guild.channels.cache.find(
      (ch) => ch.name === "manage-brangkas"
    );
    await updateBrangkasEmbed(channel);
    await updateBrangkasDetailEmbed(interaction.guild);

    await interaction.reply({
      content: `✅ Brangkas ${nama} berhasil ditambahkan!`,
      flags: MessageFlags.Ephemeral,
    });
  },
};
