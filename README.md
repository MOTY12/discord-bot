# Discord Join Notifier Bot

This bot notifies the configured owner via DM whenever a new member joins any server the bot is in.

Setup

1. Copy `.env.example` to `.env` and fill in `BOT_TOKEN` and `OWNER_ID`.

2. Install dependencies:

```bash
npm install
```

3. Run the bot:

```bash
npm start
```

Notes

- The bot uses discord.js v14 and requires the `GUILD_MEMBERS` intent to receive member join events. Make sure "SERVER MEMBERS INTENT" is enabled in the Discord Developer Portal for your bot.
- The bot will send a DM to the user ID in `OWNER_ID` and will not message the new member.
