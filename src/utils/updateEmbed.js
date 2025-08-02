import { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { getData } from './database.js';

export async function updateBrangkasEmbed(channel) {
    const db = getData();
    const embed = new EmbedBuilder()
        .setTitle('📦 Daftar Brangkas')
        .setDescription(db.brangkas.length ? db.brangkas.map(b => `• ${b.nama}`).join('\n') : 'Belum ada brangkas')
        .setColor(0x00AE86);

    const row = new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder().setCustomId('addBrangkas').setLabel('Tambah Brangkas').setStyle(ButtonStyle.Success),
            new ButtonBuilder().setCustomId('deleteBrangkas').setLabel('Hapus Brangkas').setStyle(ButtonStyle.Danger)
        );

    const msg = await findBotMessage(channel);
    if (msg) await msg.edit({ embeds: [embed], components: [row] });
    else await channel.send({ embeds: [embed], components: [row] });
}

// Fungsi baru
export async function updateBrangkasDetailEmbed(guild) {
    const db = getData();
    const channel = guild.channels.cache.find(c => c.name === 'isi-brangkas');
    if (!channel) return;

    // Ambil semua pesan bot lama, hapus
    const messages = await channel.messages.fetch();
    const botMessages = messages.filter(m => m.author.bot);
    for (const [, msg] of botMessages) await msg.delete();

    // Kirim ulang embed per brangkas
    for (const b of db.brangkas) {
        const embed = new EmbedBuilder()
            .setTitle(`📦 Brangkas: ${b.nama}`)
            .setDescription(
                b.items.length
                    ? b.items.map(i => `• ${i.nama}: ${i.qty}`).join('\n')
                    : 'Belum ada barang.'
            )
            .setColor(0x3498db);

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder().setCustomId(`addItem_${b.nama}`).setLabel('Tambah Barang').setStyle(ButtonStyle.Success),
                new ButtonBuilder().setCustomId(`deleteItem_${b.nama}`).setLabel('Hapus Barang').setStyle(ButtonStyle.Danger),
                new ButtonBuilder().setCustomId(`deposit_${b.nama}`).setLabel('Deposit').setStyle(ButtonStyle.Primary),
                new ButtonBuilder().setCustomId(`withdraw_${b.nama}`).setLabel('Withdraw').setStyle(ButtonStyle.Secondary)
            );

        await channel.send({ embeds: [embed], components: [row] });
    }
}

// Fungsi bantu cari pesan bot
async function findBotMessage(channel) {
    const msgs = await channel.messages.fetch();
    return msgs.find(m => m.author.bot);
}
