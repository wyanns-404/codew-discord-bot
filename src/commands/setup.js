import { SlashCommandBuilder, ChannelType, MessageFlags } from 'discord.js';

export default {
    data: new SlashCommandBuilder()
        .setName('setup')
        .setDescription('Setup channel untuk brangkas'),
    async execute(interaction) {
        if (!interaction.member.permissions.has('Administrator')) {
            return interaction.reply({ content: '❌ Kamu tidak punya izin.', flags: MessageFlags.Ephemeral });
        }

        await interaction.deferReply({ flags: MessageFlags.Ephemeral });

        const guild = interaction.guild;
        const channels = ['manage-brangkas', 'isi-brangkas', 'log-barang', 'log-aktivitas'];

        for (const name of channels) {
            let ch = guild.channels.cache.find(c => c.name === name);
            if (!ch) {
                ch = await guild.channels.create({
                    name,
                    type: ChannelType.GuildText
                });
            }
        }

        await interaction.editReply('✅ Channel sudah disiapkan.');
    }
};
