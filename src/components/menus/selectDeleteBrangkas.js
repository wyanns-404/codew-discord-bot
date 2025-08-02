import { getData, saveData } from '../../utils/database.js';
import { updateBrangkasEmbed } from '../../utils/updateEmbed.js';

export default {
    customId: 'select_delete_brangkas',
    async execute(interaction) {
        const selected = interaction.values[0];
        const db = getData();

        db.brangkas = db.brangkas.filter(b => b.nama !== selected);
        saveData(db);

        const channel = interaction.guild.channels.cache.find(ch => ch.name === 'manage-brangkas');
        await updateBrangkasEmbed(channel);

        await interaction.update({ content: `✅ Brangkas ${selected} dihapus.`, components: [] });
    }
};
