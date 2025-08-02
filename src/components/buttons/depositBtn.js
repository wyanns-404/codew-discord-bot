export default {
    customIdPrefix: 'deposit_',
    async execute(interaction) {
        const brangkasName = interaction.customId.replace('deposit_', '');
        await interaction.showModal({
            customId: `modal_deposit_${brangkasName}`,
            title: `Deposit ke ${brangkasName}`,
            components: [
                {
                    type: 1,
                    components: [
                        {
                            type: 4,
                            customId: 'items_list',
                            label: 'Barang (Nama:Jumlah per baris)',
                            style: 2,
                            required: true
                        }
                    ]
                },
                {
                    type: 1,
                    components: [
                        {
                            type: 4,
                            customId: 'keterangan',
                            label: 'Keterangan',
                            style: 1,
                            required: false
                        }
                    ]
                }
            ]
        });
    }
};
