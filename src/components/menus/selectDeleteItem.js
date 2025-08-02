import { deleteItem } from '../../utils/database.js';
import { updateBrangkasEmbed } from '../../utils/updateEmbed.js';

export default {
    customIdPrefix: 'select_delete_item_',
    async execute(interaction) {
        const brangkasName = interaction.customId.replace('select_delete_item_', '');
        const item = interaction.values[0];

        deleteItem(brangkasName, item);

        const channel = interaction.guild.channels.cache.find(ch => ch.name === 'manage-brangkas');
        await updateBrangkasEmbed(channel);

        await interaction.update({ content: `✅ Item ${item} dihapus dari ${brangkasName}.`, components: [] });
    }
};
