import { App } from "@slack/bolt";

import { firstNumber } from "./helpers.js";

const channel = process.env.AD_4_CHANNEL_ID!;
const operator = process.env.AD_4_OPERATOR;

interface XkcdComic {
  num: number;
  title: string;
  alt: string;
  img: string;
}

function escapeMrkdwn(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const app = new App({
  // Using AD_4_* prefix in case you would want to have multiple bots
  token: process.env.AD_4_SLACK_BOT_TOKEN!, // xoxb-
  appToken: process.env.AD_4_SLACK_APP_TOKEN!, // xapp-
  socketMode: true,
});

app.event("member_joined_channel", async ({ event, logger, say }) => {
  if (event.channel === channel) {
    const user = event.user
    await say(`hi <@${user}>! Hope you like <@${operator}>'s personal channel, <#${channel}>`)
    logger.info(`${user} joined ${channel}`)
  }
});

app.message(/\bxkcd\b/i, async ({ message, say }) => {
  if (
    message.subtype !== undefined ||
    message.bot_id ||
    !message.user ||
    message.text === undefined ||
    message.channel !== channel
  ) return;

  const thread = message.thread_ts ?? message.ts;

  const num = firstNumber(message.text)
  if (num === null) return;

  const url = `https://xkcd.com/${num}/info.0.json`;

  let res: Response
  try {
    res = await fetch(url);
  } catch {
    await say({
      text: `Could not fetch XKCD ${num}, most likely cause is a network failure, contact <@${operator}>`,
      thread_ts: thread,
    });
    return;
  }

  if (!res.ok) {
    await say({
      text: `Could not fetch XKCD ${num}, are you sure it exists? contact <@${operator}> if you believe this is a mistake`,
      thread_ts: thread,
    });
    return;
  }

  const comic = (await res.json()) as XkcdComic;
  const comicUrl = `https://xkcd.com/${comic.num}/`;

  await say({
    text: `xkcd #${comic.num}: ${comic.title} ${comicUrl}`,
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*<${comicUrl}|${escapeMrkdwn(comic.title)}>*`,
        },
      },
      {
        type: "image",
        image_url: comic.img,
        alt_text: comic.alt || comic.title,
      },
      {
        type: "context",
        elements: [{ type: "mrkdwn", text: escapeMrkdwn(comic.alt) }],
      },
    ],
    thread_ts: thread,
  });
});

app.command('/dm-me', async ({ command, ack, respond, client }) => {
  await ack();
  if (command.channel_id !== channel) {
    respond({
      text: `This bot may only be used in <#${channel}>`
    });
    return;
  };
  const user = command.user_id;

  await client.chat.postMessage({ channel: user, text: `Hi <@${user}>, I'm <@${operator}>'s bot made for day 4 of Advent` });
});

try {
  await app.start()
  app.logger.info("the bot is running");
} catch (error) {
  app.logger.error("error when running bot: ", error);
  process.exit(1);
}
