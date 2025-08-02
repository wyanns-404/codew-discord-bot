import fs from 'fs';
import path from 'path';

export async function loadEvents(client) {
    const eventsPath = path.join(process.cwd(), 'src/events');
    const eventFiles = fs.readdirSync(eventsPath).filter(f => f.endsWith('.js'));

    for (const file of eventFiles) {
        const event = (await import(`../events/${file}`)).default;
        if (event.once) {
            client.once(event.name, (...args) => event.execute(...args, client));
        } else {
            client.on(event.name, (...args) => event.execute(...args, client));
        }
    }
}
