# advent_4

Advent 4 is a slack bot made for day 4 of Hack Club Advent event.

If you are on Hack Club Slack, it lives in `#second-uninteresting-channel-name`.
The bot is made using Slack Bolt for JS in TS.

Features:
- Greeting on channel join
- Responding with xkcd to each message that contains the word `xkcd` and any numeber
- `/dm-me` slash command, which DMs you with a friendly greeting

The bot is packaged in OCI image, thanks to what it avoids dependency hell.

## License

This project is licensed under the [GNU AGPL v3.0](LICENSE).
