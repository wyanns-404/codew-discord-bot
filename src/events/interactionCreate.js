import fs from "fs";
import path from "path";
import { MessageFlags } from 'discord.js';

export default {
  name: "interactionCreate",
  async execute(interaction, client) {
    try {
      if (interaction.isChatInputCommand()) {
        const command = client.commands.get(interaction.commandName);
        if (!command) return;
        await command.execute(interaction);
        return;
      }

      let folder = "";
      if (interaction.isButton()) folder = "buttons";
      else if (interaction.isStringSelectMenu()) folder = "menus";
      else if (interaction.isModalSubmit()) folder = "modals";
      else return;

      const componentsPath = path.join(process.cwd(), "src/components", folder);
      const files = fs
        .readdirSync(componentsPath)
        .filter((f) => f.endsWith(".js"));

      for (const file of files) {
        const comp = (await import(`../components/${folder}/${file}`)).default;
        const prefix = comp.customIdPrefix || comp.customId;
        if (interaction.customId.startsWith(prefix)) {
          return comp.execute(interaction);
        }
      }
    } catch (err) {
      console.error(err);
      if (interaction.deferred || interaction.replied) {
        await interaction.followUp({
          content: "❌ Terjadi error!",
          flags: MessageFlags.Ephemeral,
        });
      } else {
        await interaction.reply({
          content: "❌ Terjadi error!",
          flags: MessageFlags.Ephemeral,
        });
      }
    }
  },
};
