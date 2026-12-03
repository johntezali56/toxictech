export default async (context) => {
    await middleware(context, async () => {
        const { client, m, body, prefix } = context;
        const pfx = prefix || '.';
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        const fmt = (msg) => `╭─❏ 「 SET WARN LIMIT」
│ ${msg}\n╰───────────────\n> 𝑇𝛩𝛸𝛪𝐶 - Ƭ𝚵₵𝚮`;

        const current = await getWarnLimit(m.chat);

        const rawInput = body.trim().split(/\s+/).slice(1).join('').replace(/[^0-9]/g, '');

        if (!rawInput) {
            await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } }).catch(() => {});
            return await client.sendMessage(m.chat, {
                text: fmt(`Current warn limit for this group: *${current}*\n│ \n│ Usage: ${pfx}setwarncount <number>\n│ Example: ${pfx}setwarncount 5\n│ \n│ When a user hits the limit\n│ they get kicked automatically. 😈\n│ Min: 1 — Max: 10`)
            });
        }

        const num = parseInt(rawInput, 10);

        if (isNaN(num) || num < 1 || num > 10) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await client.sendMessage(m.chat, { text: fmt('Give me a number between 1 and 10. Is that too hard? 🙄') });
        }

        if (num === current) {
            await client.sendMessage(m.chat, { react: { text: '⚠️', key: m.reactKey } }).catch(() => {});
            return await client.sendMessage(m.chat, { text: fmt(`Warn limit is already *${current}*. Pay attention. 😒`) });
        }

        await setWarnLimit(m.chat, num);
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});

        await client.sendMessage(m.chat, {
            text: fmt(`✅ Warn limit updated to *${num}*.\n│ Members now get kicked after ${num} warns. 😈`)
        });
    });
};
