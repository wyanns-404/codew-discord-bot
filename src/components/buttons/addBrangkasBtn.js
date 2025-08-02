export default {
    customId: 'addBrangkas',
    async execute(interaction) {
        await interaction.showModal({
            customId: 'modal_add_brangkas',
            title: 'Tambah Brangkas',
            components: [
                {
                    type: 1,
                    components: [
                        {
                            type: 4,
                            customId: 'brangkas_name',
                            label: 'Nama Brangkas',
                            style: 1,
                            required: true
                        }
                    ]
                }
            ]
        });
    }
};
