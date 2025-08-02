export default {
    customIdPrefix: 'withdraw_',
    async execute(interaction) {
        const brangkasName = interaction.customId.replace('withdraw_', '');
        await interaction.showModal({
            customId: `modal_withdraw_${brangkasName}`,
            title: `Withdraw dari ${brangkasName}`,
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
