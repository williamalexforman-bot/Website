# CSRP Discord bot

A discord.js v14 bot. Slash commands live in `commands/`, one file each, and register themselves every time the bot starts.

## 1. Make the bot in Discord

1. Open discord.com/developers/applications and pick (or create) the app.
2. **Bot** tab: tap **Reset Token** and copy it. Keep it private: anyone with it controls the bot.
3. **OAuth2 > URL Generator**: tick `bot` and `applications.commands`, pick the bot's permissions,
   open the generated link and add the bot to your server.

## 2. Host it on bot-hosting.net

1. Create a **Node.js** server in the dashboard, open it in the panel.
2. **Startup** tab:
   - **Git Repo Address**: the GitHub repo that holds these files (they must be at the repo's top level).
   - **Install Branch**: the branch name.
   - **Git Username** and **Git Access Token**: needed if the repo is private. Make a fine-grained GitHub token
     with read-only **Contents** access to just that repo.
   - **Auto Update**: on, so each restart pulls the latest code.
   - **Main file**: `index.js`.
3. **Settings** tab > **Reinstall Server**, so it clones the repo and runs `npm install`.
4. **Files** tab: create a file named `.env` with the values from `.env.example`, including your token.
5. **Console** tab > **Start**. You should see `Logged in as ...` and `Registered N commands`.

## Adding a command

Create `commands/name.js`:

```js
import { SlashCommandBuilder } from 'discord.js';

export const data = new SlashCommandBuilder().setName('name').setDescription('What it does');

export async function execute(interaction) {
  await interaction.reply('Hello!');
}
```

Push it and restart the bot.

## Run it on your own computer

Node.js 18.17 or newer: `npm install`, copy `.env.example` to `.env`, fill it in, then `npm start`.
