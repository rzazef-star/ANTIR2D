const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

client.once("ready", () => {
    console.log(`${client.user.tag} est en ligne !`);
});

const linkRegex = /(https?:\/\/|discord\.gg)/i;

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (!message.guild) return;

    if (linkRegex.test(message.content)) {
        try {
            // ignore admins
            if (message.member.permissions.has(PermissionsBitField.Flags.Administrator)) return;

            await message.delete().catch(() => {});

            await message.member.timeout(10 * 1000, "Lien interdit").catch(() => {});
        } catch (err) {
            console.log(err);
        }
    }
});

client.login(process.env.TOKEN);
