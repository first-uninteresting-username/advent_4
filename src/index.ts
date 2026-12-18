import { App } from "@slack/bolt";

const channel = process.env.AD_4_CHANNEL_ID!;
const operator = process.env.AD_4_OPERATOR;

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

try {
  await app.start()
  app.logger.info("the bot is running");
} catch (error) {
  app.logger.error("error when running bot: ", error);
  process.exit(1);
}
