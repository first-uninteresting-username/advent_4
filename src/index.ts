import { App } from "@slack/bolt";

const channel = process.env.AD_4_CHANNEL_ID;

let app = new App()
try {
  app = new App({
    // Using AD_4_* prefix in case you would want to have multiple bots
    token: process.env.AD_4_SLACK_BOT_TOKEN!, // xoxb-
    appToken: process.env.AD_4_SLACK_APP_TOKEN!, // xapp-
    socketMode: true,
  });
} catch (error) {
  console.error("bot failed at initialization ", error);
  process.exit(1);
}



try {
  await app.start()
  app.logger.info("the bot is running");
} catch (error) {
  app.logger.error("error when running bot: ", error);
  process.exit(1);
}
