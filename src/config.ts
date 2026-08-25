import dotenv from "dotenv";

dotenv.config();

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function optionalEnv(name: string): string {
  return process.env[name] ?? "";
}

function envFlag(name: string, fallback = false): boolean {
  const value = process.env[name];
  if (value === undefined) return fallback;
  return ["1", "true", "yes", "on"].includes(value.trim().toLowerCase());
}

export const config = {
  discordToken: requireEnv("DISCORD_TOKEN"),
  applicationId: requireEnv("DISCORD_APPLICATION_ID"),
  guildId: requireEnv("DISCORD_GUILD_ID"),
  modmailCategoryId: requireEnv("MODMAIL_CATEGORY_ID"),

  // The legacy linked-roles web dashboard is retained but disabled by default.
  // These variables are only needed when ENABLE_WEB_DASHBOARD=true.
  webDashboardEnabled: envFlag("ENABLE_WEB_DASHBOARD", false),
  discordClientId: optionalEnv("DISCORD_CLIENT_ID"),
  discordClientSecret: optionalEnv("DISCORD_CLIENT_SECRET"),
  contributorRoleId: optionalEnv("CONTRIBUTOR_ROLE_ID"),
  discordRedirectUri: optionalEnv("DISCORD_REDIRECT_URI"),
  githubClientId: optionalEnv("GITHUB_CLIENT_ID"),
  githubClientSecret: optionalEnv("GITHUB_CLIENT_SECRET"),
  githubRedirectUri: optionalEnv("GITHUB_REDIRECT_URI"),
  sessionSecret: optionalEnv("SESSION_SECRET"),
  port: Number(process.env.PORT ?? 3000),
  repoOwner: process.env.REPO_OWNER ?? "reinacchi",
  repoName: process.env.REPO_NAME ?? "voidchan",
  baseUrl: process.env.BASE_URL ?? `http://localhost:${process.env.PORT ?? 3000}`
};
