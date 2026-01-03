// Load environment variables from a .env file (BOT_TOKEN and OWNER_ID)
require('dotenv').config();

// Import discord.js v14 classes and enums
const { Client, GatewayIntentBits, Partials, Events } = require('discord.js');

// Create a new client instance with the necessary intents and partials.
// - GatewayIntentBits.Guilds: to receive basic guild events
// - GatewayIntentBits.GuildMembers: to receive the 'guildMemberAdd' event when someone joins
// Partials.Channel: allows creating/fetching DM channels if needed
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
  partials: [Partials.Channel]
});

// Ensure token and owner ID are provided
const TOKEN = process.env.BOT_TOKEN;
const OWNER_ID = process.env.OWNER_ID; // Your Discord user ID (the bot will DM this user)

if (!TOKEN) {
  console.error('Error: BOT_TOKEN not set in environment. See README.md');
  process.exit(1);
}
if (!OWNER_ID) {
  console.error('Error: OWNER_ID not set in environment. See README.md');
  process.exit(1);
}

// When the client is ready, log a message
client.once(Events.ClientReady, c => {
  console.log(`Logged in as ${c.user.tag}`);
});

// Listen for new guild members joining
// 'guildMemberAdd' provides a GuildMember object representing the new user
client.on(Events.GuildMemberAdd, async (member) => {
  try {
    // Fetch the owner's user object so we can DM them
    const owner = await client.users.fetch(OWNER_ID, { force: true });

    // Build the notification message including new user's tag and the server name
    const message = `New member joined: ${member.user.tag} on server: ${member.guild.name}`;

    // Send a direct message to the owner. Do NOT message the new member.
    await owner.send(message);
    console.log(`Notified owner about ${member.user.tag}`);
  } catch (err) {
    console.error('Failed to notify owner about new member:', err);
  }
});

// Log in to Discord with the bot token
client.login(TOKEN).catch(err => {
  console.error('Failed to login:', err);
  process.exit(1);
});
