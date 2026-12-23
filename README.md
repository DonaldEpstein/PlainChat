# PlainChat
<div align="center">

# 💬 PlainChat

**A clean, popup-free chat interface powered by the OpenAI API.**

![Status](https://img.shields.io/badge/status-in%20development-orange?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=nextdotjs)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

[Features](#-features) • [Quick start](#-quick-start) • [Configuration](#-configuration) • [Contributing](#-contributing)

</div>

---

## ✨ Why PlainChat?

Just you and the conversation. No upsell banners, no popups, no clutter.

## 🚀 Features

- [ ] ⚡ Streaming responses
- [ ] 🗂️ Saved chat history
- [ ] 📝 Markdown and code highlighting
- [ ] 📎 File and image uploads
- [ ] 🔍 Web search
- [ ] 🎨 Image generation
- [ ] 🌗 Light and dark mode

## 🏁 Quick start

You'll need [Node.js](https://nodejs.org) (current LTS) and an [OpenAI API key](https://platform.openai.com/api-keys).

```bash
git clone https://github.com/YOUR_USERNAME/plainchat.git
cd plainchat
npm install
cp .env.example .env.local
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## 🔧 Configuration

Add these to `.env.local`:

| Variable | Description |
| --- | --- |
| `OPENAI_API_KEY` | Your secret API key |
| `OPENAI_MODEL` | The model to use for replies |

> [!WARNING]
> Keep your API key on the server. Never commit it or expose it in browser code.

> [!NOTE]
> API usage is billed by OpenAI. If you host this publicly, add authentication and rate limits.

## 🤝 Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first.

## 📄 License

Released under the [MIT License](LICENSE).

---

<div align="center">
<sub>Not affiliated with or endorsed by OpenAI.</sub>
</div>
