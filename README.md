# ✨ Welcome to Your Spark Template!
You've just launched your brand-new Spark Template Codespace — everything’s fired up and ready for you to explore, build, and create with Spark!

This template is your blank canvas. It comes with a minimal setup to help you get started quickly with Spark development.

🚀 What's Inside?
- A clean, minimal Spark environment
- Pre-configured for local development
- Ready to scale with your ideas
  
🧠 What Can You Do?

Right now, this is just a starting point — the perfect place to begin building and testing your Spark applications.

🧹 Just Exploring?
No problem! If you were just checking things out and don’t need to keep this code:

- Simply delete your Spark.
- Everything will be cleaned up — no traces left behind.

## ☁️ Deploying to Cloudflare Pages

This project is configured for deployment to [Cloudflare Pages](https://pages.cloudflare.com/).

### Automatic Deployment (GitHub Actions)

Pushes to the `main` branch will automatically deploy to Cloudflare Pages via the GitHub Actions workflow.

**Required GitHub Secrets:**

| Secret | Description |
|--------|-------------|
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token with Pages edit permissions |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID |

To set these up:
1. Go to your repository **Settings → Secrets and variables → Actions**
2. Add the two secrets listed above

### Manual Deployment

```bash
npm run build
npm run deploy
```

> You must have `wrangler` installed and authenticated (`npx wrangler login`).

📄 License For Spark Template Resources 

The Spark Template files and resources from GitHub are licensed under the terms of the MIT license, Copyright GitHub, Inc.
