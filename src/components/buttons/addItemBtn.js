export default {
    customIdPrefix: 'addItem_',
    async execute(interaction) {
        const brangkasName = interaction.customId.replace('addItem_', '');
        await interaction.showModal({
            customId: `modal_add_item_${brangkasName}`,
            title: `Tambah Barang ke ${brangkasName}`,
            components: [
                {
                    type: 1,
                    components: [
                        {
                            type: 4,
                            customId: 'item_name',
                            label: 'Nama Barang',
                            style: 1,
                            required: true
                        }
                    ]
                },
                {
                    type: 1,
                    components: [
                        {
                            type: 4,
                            customId: 'item_qty',
                            label: 'Jumlah',
                            style: 1,
                            required: true
                        }
                    ]
                }
            ]
        });
    }
};
