import fs from 'fs';
import path from 'path';

export async function loadCommands(client) {
    client.commands.clear();

    const commandsPath = path.join(process.cwd(), 'src/commands');
    const files = fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'));

    for (const file of files) {
        const cmd = (await import(`../commands/${file}`)).default;
        if (!cmd?.data || !cmd?.execute) continue;
        client.commands.set(cmd.data.name, cmd);
    }

    await client.application.commands.set(client.commands.map(c => c.data.toJSON()));
    console.log('✅ Commands Loaded');
}
