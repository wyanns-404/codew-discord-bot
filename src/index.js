import { Client, GatewayIntentBits, Collection } from 'discord.js';
import dotenv from 'dotenv';
import { loadEvents } from './handlers/eventHandler.js';

dotenv.config();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();

await loadEvents(client);
client.login(process.env.DISCORD_TOKEN);
