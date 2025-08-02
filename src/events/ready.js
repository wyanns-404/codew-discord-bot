import { loadCommands } from '../handlers/commandHandler.js';

export default {
    name: 'ready',
    once: true,
    async execute(client) {
        console.log(`✅ Logged in as ${client.user.tag}`);
        await loadCommands(client);
    }
};
