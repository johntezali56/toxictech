import middleware from '../../utils/botUtil/middleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

export default async (context) => {
    await middleware(context, async () => {
        const { client, m, isBotAdmin } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        if (!m.isGroup) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, `╭─❏ 「 XKILL」\n│ This command is meant for groups.\n╰───────────────\n> 𝑇𝛩𝛸𝛪𝐶 - Ƭ𝚵₵𝚮`);
        }
        if (!isBotAdmin) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, `╭─❏ 「 XKILL」\n│ I need admin privileges.\n╰───────────────\n> 𝑇𝛩𝛸𝛪𝐶 - Ƭ𝚵₵𝚮`);
        }

        const normalizeJid = (jid) => {
            if (!jid) return '';
            return jid.split('@')[0].split(':')[0].replace(/\D/g, '') + '@s.whatsapp.net';
        };

        const resolveParticipantJid = (p) => {
            if (p.pn) return String(p.pn).replace(/\D/g, '') + '@s.whatsapp.net';
            const base = p.jid || p.id || '';
            if (base && !base.endsWith('@lid')) return normalizeJid(base);
            if (globalThis.resolvePhoneFromLid) {
                const phone = globalThis.resolvePhoneFromLid(base);
                if (phone && !phone.endsWith('@lid')) return normalizeJid(phone);
            }
            if (globalThis.lidPhoneCache) {
                const lidNum = base.split('@')[0].split(':')[0].replace(/\D/g, '');
                const cached = globalThis.lidPhoneCache.get(lidNum);
                if (cached) return String(cached).replace(/\D/g, '') + '@s.whatsapp.net';
            }
            return base;
        };

        const groupMetadata = await client.groupMetadata(m.chat);
        const participants = groupMetadata.participants;
        const botNum = (client.user?.id || '').split('@')[0].split(':')[0].replace(/\D/g, '');
        const botLid = (client.user?.lid || '').split('@')[0].split(':')[0].replace(/\D/g, '');
        const senderNum = (m.sender || '').split('@')[0].split(':')[0].replace(/\D/g, '');
        const senderLid = (m.key?.participant || m.sender || '').split('@')[0].split(':')[0].replace(/\D/g, '');

        const usersToKick = participants.filter(p => {
            const pJid = resolveParticipantJid(p);
            const pNum = pJid.split('@')[0].split(':')[0].replace(/\D/g, '');
            const pLid = (p.lid || (String(p.id || '').endsWith('@lid') ? p.id : '')).split('@')[0].split(':')[0].replace(/\D/g, '');
            if (pNum && (pNum === botNum || pNum === senderNum)) return false;
            if (pLid && (pLid === botLid || pLid === senderLid)) return false;
            return Boolean(pJid);
        });

        await client.sendMessage(m.chat, { react: { text: '⚠️', key: m.reactKey } });
        await sendInteractive(client, m, `╭─❏ 「 TERMINATION」
│ GROUP TERMINATION INITIATED\n│ Removing ${usersToKick.length} participants.\n│ The group will be renamed.\n│ THIS PROCESS CANNOT BE STOPPED.\n╰───────────────\n> 𝑇𝛩𝛸𝛪𝐶 - Ƭ𝚵₵𝚮`);

        try { await client.groupUpdateSubject(m.chat, "Proven Useless🦄🚮"); } catch (e) {}
        try { await client.groupUpdateDescription(m.chat, "Terminated by Tσxιƈ-ɱԃȥ\n\nA collection of digital disappointments. Your contributions were as valuable as your existence—negligible."); } catch (e) {}
        try { await client.groupRevokeInvite(m.chat); } catch (e) {}
        try { await client.groupSettingUpdate(m.chat, 'announcement'); } catch (e) {}

        for (const p of usersToKick) {
            try {
                const jid = resolveParticipantJid(p);
                await client.groupParticipantsUpdate(m.chat, [jid], 'remove');
                await new Promise(res => setTimeout(res, 500));
            } catch (e) {}
        }

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
        await sendInteractive(client, m, `╭─❏ 「 COMPLETE」
│ TERMINATION COMPLETE\n│ All participants removed.\n│ Group secured.\n╰───────────────\n> 𝑇𝛩𝛸𝛪𝐶 - Ƭ𝚵₵𝚮`);
    });
};
