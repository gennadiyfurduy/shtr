const { TeamsActivityHandler, CardFactory } = require('botbuilder');
const { translate } = require('./translator');

function stripHtml(html) {
    if (!html) return '';
    return html
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/?p>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

function buildResultCard(original, translated) {
    return {
        type: 'AdaptiveCard',
        $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
        version: '1.4',
        body: [
            {
                type: 'TextBlock',
                text: 'Shlyokavitsa → Cyrillic',
                weight: 'Bolder',
                size: 'Medium'
            },
            {
                type: 'TextBlock',
                text: 'Original',
                weight: 'Bolder',
                spacing: 'Medium'
            },
            {
                type: 'TextBlock',
                text: original || '(empty)',
                wrap: true
            },
            {
                type: 'TextBlock',
                text: 'Translation',
                weight: 'Bolder',
                spacing: 'Medium'
            },
            {
                type: 'TextBlock',
                text: translated || '(empty)',
                wrap: true
            }
        ]
    };
}

class ShlyokavitsaBot extends TeamsActivityHandler {
    async handleTeamsMessagingExtensionSubmitAction(context, action) {
        const payload = action.messagePayload || {};
        const htmlContent = payload.body && payload.body.content ? payload.body.content : '';
        const text = stripHtml(htmlContent) || payload.body?.contentText || payload.text || '';
        const translated = translate(text);

        const card = buildResultCard(text, translated);

        return {
            task: {
                type: 'continue',
                value: {
                    title: 'Cyrillic Translation',
                    width: 520,
                    height: 520,
                    card: CardFactory.adaptiveCard(card)
                }
            }
        };
    }
}

module.exports = {
    ShlyokavitsaBot
};
