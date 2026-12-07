<div align="center">

# 🛡️ CyberGuard SOC

**Enterprise Security Operations & Threat Intelligence Suite**

[![Live Demo](https://img.shields.io/badge/Live_Demo-cyberguard--soc--abhay.netlify.app-10B981?style=for-the-badge&logo=netlify&logoColor=white)](https://cyberguard-soc-abhay.netlify.app)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Security Modules](https://img.shields.io/badge/SOC_Modules-5_Integrated-10B981?style=for-the-badge)](#)

<br/>

<p align="center">
  <img src="./docs/soc-preview.png" alt="CyberGuard SOC Live Dashboard" width="85%" />
</p>

[Modules](#-integrated-soc-modules) • [Architecture](#-project-structure) • [Run Locally](#-run-locally)

</div>

---

## 🎯 Overview

**CyberGuard SOC** is a company-grade Security Operations Center (SOC) & AppSec workbench uniting **5 defensive cybersecurity engines** inside a single unified executive platform:

## 🛡️ Integrated SOC Modules

| # | Module | Key Capabilities |
| :-: | :--- | :--- |
| **01** | 🔐 **Password Strength Checker** | Real-time Shannon entropy (bits), GPU crack-time estimation, policy checklist, breach-dictionary check, and Web Crypto passphrase generator. |
| **02** | 📡 **Network Packet Analyzer** | Multi-protocol packet table (`TLSv1.3`, `DNS`, `HTTP`, `SSH`, `TCP`), protocol filter, hex/payload inspector, and automated anomaly alerts. |
| **03** | 🎣 **Phishing URL Detector** | Weighted ML/heuristic feature extractor scoring IP hosts, punycode, risky TLDs, `@` obfuscation, and brand impersonation (`0–100%` gauge). |
| **04** | 🌐 **Web App Security Scanner** | Defensive OWASP Top 10 header & HTML lab auditor flagging missing CSP/HSTS/X-Frame-Options, wildcard CORS, mixed content, and DOM XSS sinks. |
| **05** | 🚨 **Log-Based Intrusion Detection** | SIEM auth-log correlator detecting SSH brute-force bursts, password spraying, post-failure root access, SQLi/traversal probes, and `ufw` blocklist export. |

## 📂 Project Structure

```text
cyberguard-soc/
├── src/
│   ├── utils/
│   │   └── securityEngines.js   # Entropy, Packet, Phishing ML, OWASP & SIEM engines
│   ├── App.jsx                  # Enterprise SOC sidebar, Overview & 5 module consoles
│   ├── index.css
│   └── main.jsx
├── index.html
├── netlify.toml
└── package.json
```

## 💻 Run Locally

```bash
git clone https://github.com/ChampOP008/cyberguard-soc.git
cd cyberguard-soc
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## 👤 Author

**Abhay Dinesh Naik** — AWS Cloud Engineer & Cybersecurity Enthusiast  
🐙 [github.com/ChampOP008](https://github.com/ChampOP008) · 📧 `nabhay858@gmail.com`
