import { api } from 'sdk';
import { buildStartReply } from '../lib/welcome.js';

export default async function (message) {
  if (message?.chat?.type !== 'private' || !message.chat.id) return;
  if (typeof message.text !== 'string') return;

  const command = message.text.trim().split(/\s+/, 1)[0].split('@', 1)[0];
  if (command !== '/start') return;

  await api.sendMessage({
    chat_id: message.chat.id,
    ...buildStartReply()
  });
}
