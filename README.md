# Nekozane (VoidChan)

- A simple helper Discord bot for [VoidChan](https://github.com/reinacchi/voidchan).

**Mugi Nekozane** (猫実 麦) is the female protagonist of the romantic comedy manga series **Learning to Love My Cat-like Classmate** (Japanese: Tonari no Neko to Koi Shirazu), written and illustrated by Akinoko.

This project is exclusively designed for the VoidChan ecosystem and should not be utilised for any personal purposes.

## Coolify deployment (Discord bot only)

The included `Dockerfile` runs Nekozane as a Discord bot without starting the legacy Express/OAuth web dashboard.

In Coolify:

1. Create a new application from this repository and select **Dockerfile** as the build pack.
2. Do not configure a public domain or exposed HTTP port; the bot connects outbound to Discord and does not need an inbound web route.
3. Add these required environment variables:
   - `DISCORD_TOKEN`
   - `DISCORD_APPLICATION_ID`
   - `DISCORD_GUILD_ID`
   - `MODMAIL_CATEGORY_ID`
4. Set `ENABLE_WEB_DASHBOARD=false` (this is also the Docker image default).
5. Add persistent storage mounted at `/app/data` so `modmail.sqlite` survives deployments/restarts.

The linked-roles web dashboard/OAuth code is still present. It is only started when `ENABLE_WEB_DASHBOARD=true`; its additional variables are documented in `.env.example`.
