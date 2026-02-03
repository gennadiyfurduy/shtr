const express = require('express');
const { BotFrameworkAdapter } = require('botbuilder');
const { ShlyokavitsaBot } = require('./bot');

const app = express();

const adapter = new BotFrameworkAdapter({
    appId: process.env.MicrosoftAppId || '',
    appPassword: process.env.MicrosoftAppPassword || ''
});

adapter.onTurnError = async (context, error) => {
    console.error('[onTurnError]', error);
    await context.sendActivity('The bot encountered an error.');
};

const bot = new ShlyokavitsaBot();

app.post('/api/messages', express.json(), (req, res) => {
    adapter.processActivity(req, res, async (context) => {
        await bot.run(context);
    });
});

const port = process.env.PORT || 3978;
app.listen(port, () => {
    console.log(`Bot server listening on port ${port}`);
});
