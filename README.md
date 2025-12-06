# DM Triage 📨

A 100% local, privacy-first tool to process Twitter/X DM exports and find top candidates instantly.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![No Backend](https://img.shields.io/badge/backend-none-green.svg)
![Privacy](https://img.shields.io/badge/privacy-100%25%20local-purple.svg)
![JavaScript](https://img.shields.io/badge/javascript-ES6+-yellow.svg)
![HTML5](https://img.shields.io/badge/html-5-orange.svg)

---

## 🎯 The Problem

Recruiters and founders often receive **hundreds or thousands of DMs** from potential candidates on Twitter/X. Reading each message manually is:

- ⏰ Time-consuming (hours of scrolling)
- 😵 Overwhelming (easy to miss great candidates)
- 🔄 Repetitive (same evaluation process for each DM)
- 📉 Inefficient (no way to filter or sort)

**You need a smarter way to find the best candidates without reading 2,000+ messages.**

---

## ✨ The Solution

DM Triage is a **local-first recruitment tool** that automatically processes your Twitter DM export and gives you an instant, filterable dashboard of candidates.

### What It Does

| Feature | Description |
|---------|-------------|
| 📂 **Parses Twitter Export** | Reads your official Twitter data archive (ZIP or JS file) |
| 🏷️ **Classifies Roles** | Detects Intern, Full-time, Freelance, or Unknown |
| 🛠️ **Detects Skills** | Identifies LLM/GenAI, Backend, Frontend, DevOps, Mobile, Data |
| 📊 **Scores Candidates** | Assigns 0-100 score based on signals |
| 🚩 **Flags Signals** | Shows GitHub, Portfolio, Resume, Experience at a glance |
| 🔍 **Search & Filter** | Find exactly who you're looking for |
| 📥 **Export to CSV** | Download results for your ATS or spreadsheet |
| 👤 **Open Profiles** | One-click to view candidate's Twitter profile |

### Why It's Different

- **100% Local**: Everything runs in your browser. No server, no cloud, no data transmission.
- **Zero Cost**: No API keys, no subscriptions, no limits.
- **Privacy-First**: Your DMs never leave your machine.
- **Instant Results**: Process thousands of DMs in seconds.

---

## 🚀 Quick Start

### Step 1: Get Your Twitter Data Export

1. Go to [Twitter Settings](https://twitter.com/settings/account)
2. Click **"Your Account"** → **"Download an archive of your data"**
3. Confirm your password and request the download
4. Wait 24-48 hours (Twitter will email you when ready)
5. Download the ZIP file

### Step 2: Run the Tool

**Option A: Direct Open**
```
Just double-click index.html → Opens in your browser
```

**Option B: VS Code Live Server**
```
Right-click index.html → "Open with Live Server"
```

### Step 3: Upload & Analyze

1. Drag & drop your `twitter-*.zip` file into the upload zone
2. Wait a few seconds for processing
3. Explore your candidate dashboard!

---

## 📁 Project Structure

```
dm-triage/
│
├── index.html              # Main entry point
│
├── css/
│   └── styles.css          # Complete styling (dark theme)
│
├── js/
│   ├── config.js           # Keywords, settings, quick replies
│   ├── parser.js           # ZIP extraction & JS parsing
│   ├── classifier.js       # Role detection, skill tagging, scoring
│   ├── ui.js               # DOM manipulation & rendering
│   └── app.js              # Main controller & event handling
│
├── README.md               # Documentation (you're here!)
├── LICENSE                 # MIT License
└── .gitignore              # Git ignore rules
```

### Architecture Overview

```
┌─────────────┐     ┌─────────────┐     ┌──────────────┐
│   parser.js │────▶│classifier.js│────▶│    ui.js     │
│             │     │             │     │              │
│ Extract DMs │     │ Detect skills│    │ Render table │
│ from ZIP/JS │     │ Calculate   │     │ Handle events│
└─────────────┘     │ scores      │     └──────────────┘
                    └─────────────┘
                          │
                          ▼
                    ┌─────────────┐
                    │  config.js  │
                    │             │
                    │ Keywords &  │
                    │ Settings    │
                    └─────────────┘
```

---

## 🔧 How It Works

### 1. File Parsing (`parser.js`)

The tool accepts two file types:

- **ZIP File**: Twitter's complete data archive
- **JS File**: The `direct-messages.js` file extracted manually

Twitter exports DMs in this format:
```javascript
window.YTD.direct_messages.part0 = [
  {
    "dmConversation": {
      "messages": [
        {
          "messageCreate": {
            "senderId": "123456789",
            "text": "Hi, I'm interested in the role...",
            "createdAt": "2024-01-15T10:30:00.000Z"
          }
        }
      ]
    }
  }
]
```

### 2. Classification Engine (`classifier.js`)

**Role Detection** — Scans for keywords:

| Role | Keywords |
|------|----------|
| Intern | `intern`, `internship`, `student`, `fresher`, `graduate`, `final year` |
| Full-time | `full time`, `full-time`, `ft`, `permanent`, `seeking position` |
| Freelance | `freelance`, `contract`, `contractor`, `consulting`, `part time` |

**Skill Detection** — Identifies technical skills:

| Category | Keywords |
|----------|----------|
| LLM / GenAI | `llm`, `gpt`, `langchain`, `rag`, `transformer`, `openai`, `huggingface` |
| Backend | `backend`, `node`, `python`, `java`, `postgres`, `mongodb`, `django`, `fastapi` |
| Frontend | `react`, `vue`, `angular`, `javascript`, `typescript`, `nextjs`, `tailwind` |
| DevOps | `docker`, `aws`, `kubernetes`, `terraform`, `ci/cd`, `jenkins` |
| Distributed | `kafka`, `redis`, `grpc`, `microservices`, `elasticsearch` |
| Mobile | `react native`, `flutter`, `ios`, `android`, `swift`, `kotlin` |
| Data | `machine learning`, `pandas`, `tensorflow`, `pytorch`, `data science` |

**Signal Detection** — Flags important indicators:

| Signal | What It Looks For |
|--------|-------------------|
| 💻 GitHub | `github.com` links |
| 🌐 Portfolio | `portfolio`, personal website links |
| 📄 Resume | `resume`, `cv`, Google Drive links, LinkedIn |
| ⭐ Experience | `years of experience`, `senior`, `lead`, `worked at` |

### 3. Scoring Algorithm

Each candidate gets a score from 0-100:

```
Score Breakdown:
├── Skills detected (10 pts each, max 40)
├── Role clarity (+15 if not "unknown")
├── GitHub link (+10)
├── Portfolio link (+8)
├── Resume/LinkedIn (+7)
├── Experience mentioned (+8)
├── Startup background (+4)
├── Research/papers (+3)
└── Message quality (+5 if detailed)
```

**Score Interpretation:**

| Score | Meaning | Action |
|-------|---------|--------|
| 70+ | 🟢 Strong candidate | Review immediately |
| 40-69 | 🟡 Potential fit | Worth a look |
| Below 40 | 🔴 Low signal | Skip or quick scan |

---

## 🎨 Features

### Dashboard Stats
Shows instant overview:
- Total DMs processed
- LLM/GenAI candidates
- Backend developers
- Interns
- Full-time seekers
- High scorers (70+)

### Filtering
One-click filters:
- **All** — Show everyone
- **LLM** — GenAI/ML candidates only
- **Backend** — Backend developers
- **Interns** — Students and freshers
- **Full-time** — Permanent role seekers
- **Has GitHub** — Candidates with GitHub links
- **Score 70+** — Top tier only

### Sorting
Order results by:
- Score (High → Low)
- Score (Low → High)
- Role Type
- Handle A-Z

### Quick Replies
Copy pre-written responses:
- **Thanks** — Acknowledge receipt
- **Portfolio?** — Request more info
- **Not now** — Polite rejection

### Actions
- **👤 Profile** — Opens candidate's Twitter profile directly
- **🔍 Find** — Copies message text to search in your Twitter DMs

### CSV Export
Download all results with columns:
- Handle, Message, Role, Skills, Score, Has GitHub, Has Portfolio, Has Resume, URLs

---

## 🛠️ Customization

### Add New Keywords

Edit `js/config.js`:

```javascript
// Add a new skill category
const SKILL_KEYWORDS = {
    // ... existing categories ...
    
    'Blockchain': [
        'solidity', 'ethereum', 'web3', 'smart contract',
        'defi', 'nft', 'blockchain', 'crypto'
    ]
};
```

### Adjust Scoring

Edit `js/classifier.js` in the `calculateScore()` function:

```javascript
// Make GitHub worth more
if (candidate.signals.github) score += 15; // was 10

// Add new signal
if (candidate.signals.blockchain) score += 12;
```

### Add Quick Replies

Edit `js/config.js`:

```javascript
QUICK_REPLIES: [
    // ... existing replies ...
    {
        label: "Schedule",
        text: "Thanks! Let's schedule a quick call. What times work for you this week?"
    }
]
```

---

## 🔒 Privacy & Security

| Aspect | Guarantee |
|--------|-----------|
| Data Storage | None — everything is in-memory |
| Network Requests | None — fully offline capable |
| External APIs | None — no API keys needed |
| Tracking | None — no analytics whatsoever |
| Data Transmission | None — your DMs stay on your machine |

**Your data flow:**
```
Your Computer                          Internet
┌─────────────────────┐                ┌─────────┐
│ Twitter ZIP file    │                │         │
│         ↓           │                │  NEVER  │
│ Browser processes   │ ──── ✗ ────── │ TOUCHES │
│         ↓           │                │         │
│ Dashboard displays  │                └─────────┘
└─────────────────────┘
```

---

## 🧪 Testing

### Sample Data

Create a test file `test-data.js`:

```javascript
window.YTD.direct_messages.part0 = [
  {
    "dmConversation": {
      "conversationId": "1",
      "messages": [{
        "messageCreate": {
          "senderId": "12345",
          "text": "Hi! I'm a Backend developer with 3 YOE. GitHub: github.com/test",
          "createdAt": "2024-01-01T10:00:00.000Z"
        }
      }]
    }
  }
];
```

Upload this file to test the tool.

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Ideas for Contribution

- [ ] Add more skill categories (Blockchain, Security, etc.)
- [ ] Improve scoring algorithm with ML
- [ ] Add dark/light theme toggle
- [ ] Support other platforms (LinkedIn exports)
- [ ] Add candidate notes feature
- [ ] Browser extension version

---

## 📋 Roadmap

| Version | Features |
|---------|----------|
| v1.0 | ✅ Basic parsing, classification, dashboard |
| v1.1 | 🔄 Profile links, Find in DMs |
| v2.0 | 📋 Candidate notes, tags |
| v2.1 | 🔔 Browser extension |
| v3.0 | 🤖 Local ML scoring (TensorFlow.js) |

---

## ❓ FAQ

**Q: Is my data safe?**
A: Yes. Everything runs in your browser. No data is ever sent anywhere.

**Q: Why can't I see real usernames?**
A: Twitter's export only includes user IDs, not usernames. Use the "Profile" button to see the actual account.

**Q: Can I use this for LinkedIn?**
A: Not yet, but it's on the roadmap.

**Q: Does it work offline?**
A: Yes, after the first load (fonts are loaded from Google Fonts).

**Q: Can I customize the keywords?**
A: Yes! Edit `js/config.js` to add your own.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

You're free to:
- ✅ Use commercially
- ✅ Modify
- ✅ Distribute
- ✅ Use privately

---

## 🙏 Acknowledgments

- Built to solve a real problem faced by recruiters and founders
- Inspired by the need for privacy-first tools
- Thanks to the open-source community

---

## 📬 Contact

Have questions or suggestions?

- Open an [Issue](../../issues)
- Submit a [Pull Request](../../pulls)

---

<p align="center">
  <b>Made with ❤️ for recruiters who value their time and candidates' privacy</b>
</p>

<p align="center">
  ⭐ Star this repo if you find it useful!
</p>
