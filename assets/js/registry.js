import hacked from '../../templates/hacked/template.js';
import bossDms from '../../templates/boss-dms/template.js';
import gifSpam from '../../templates/gif-spam/template.js';
import twitchCam from '../../templates/twitch-cam/template.js';
import bsod from '../../templates/bsod/template.js';
import outlookReply from '../../templates/outlook-reply/template.js';
import resignation from '../../templates/resignation/template.js';

export const templates = [
  hacked,
  bossDms,
  gifSpam,
  twitchCam,
  bsod,
  outlookReply,
  resignation,
];

export function getTemplate(id) {
  return templates.find((t) => t.id === id) || null;
}
