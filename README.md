# Smart India Hackathon 2026 — Campus Selection & Support Desk

> **Official competition platform, team registration portal, live arena broadcast, and real-time floor support desk for Smart India Hackathon (SIH 2026) — Campus Selection Edition.**  
> **Exclusively for currently enrolled students of GITAM Deemed to be University, Bengaluru Campus.**  
> Organized by the **Venture Development Centre (VDC)**, **GITAM Deemed to be University, Bengaluru Campus**.  
> Developed by **DhigveerrajuG**.

---

## 📌 Overview

This platform is a unified, high-performance web system designed for the **36-Hour Smart India Hackathon 2026 Campus Internal Selection Hackathon** hosted at the GITAM University Bengaluru campus. It serves as both the **campus competition showcase** (GITAM team registration, campus cash prizes, national nominations, arena updates, scale metrics, hall of fame, photo gallery, 36H schedule, challenge tracks) and the **operational command engine** (floor ticket dispatch, volunteer mobile console, real-time SSE broadcasts, and SLA telemetry).

Runs with **zero external dependencies** using Python standard library (`http.server`, `sqlite3` WAL mode, `threading`) with sub-millisecond response times.

---

## 🚀 Key Platform Capabilities

### 1. 🏛️ Campus Competition Portal (`index.html`)
* **Exclusive GITAM Team Registration**: Complete 3-step interactive team registration with student roll number verification (`VU21CSEN...`), department selection, dynamic member rows (3–6 members), track selection, and instant official ID generation (`SIH26-GXXX`) with printable receipts.
* **Arena Broadcast Wire & Ticker**: Clean announcement marquee and filterable update cards powered by Server-Sent Events (SSE).
* **Campus Hackathon Scale & Numbers**: Dynamic metric cards tracking **50+ shortlisted campus teams**, **300+ student innovators**, **36 continuous hours**, **₹1,50,000+ direct cash prizes**, **25+ faculty/industry mentors**, and **Top winning teams nominated to National SIH 2026**.
* **Campus Cash Prizes & VDC Incubation Grants**:
  * 🥇 **Campus Champion (1st Place)**: ₹50,000 Cash + Official Nomination to National SIH 2026 representing GITAM Bengaluru + VDC Seed Incubation Grant (up to ₹2,50,000) + Champion Trophy & Medals.
  * 🥈 **1st Runner-Up (2nd Place)**: ₹30,000 Cash + National SIH Reserve Nomination + $5,000 AWS Cloud Credits.
  * 🥉 **2nd Runner-Up (3rd Place)**: ₹20,000 Cash + Hardware Maker Passes & Prototyping Lab Access.
  * 🏆 **4x Track Champions**: ₹10,000 each (₹40,000 total across Healthcare, CleanTech, AgriTech, and AI).
  * 🌟 **Special Campus Citations**: Best All-Women Team (₹10,000), Best Freshman/1st-Year Hack (₹10,000), Best Hardware/IoT Hack (₹10,000).
  * **Campus Prize Progression**: 3-year progression table (SIH 2024 to 2026).
* **Hall of Fame (GITAM Bengaluru Campus Innovators)**: Filterable showcase highlighting past campus winning student teams from previous internal editions (*Team CleanWaterAI*, *Team AgroDrone GITAM*, *Team MediPulse*, *Team CyberMesh*, *Team SmartGrid IoT*, *Team BioTrack*).
* **Campus Photo Gallery**: Category-filtered visual memories (*Innovation Atrium*, *Faculty Mentorship*, *Hardware Lab 104*, *Award Ceremony*) with a responsive Lightbox modal viewer.
* **36-Hour Hackathon Roadmap**: Day 1, Day 2, and Day 3 interactive milestone tabs with status badges and code freeze countdown.
* **6 Challenge Problem Tracks**: Problem statements with difficulty ratings, ministry sponsors, and direct track registration.
* **VDC Startup Ecosystem**: Overview of incubation facilities, patent filing support, and campus location map on Doddaballapur Road, Bengaluru.

### 2. 🛟 Floor Support & Rapid Helpdesk (`report.html`)
* Instant issue reporting for high-density hackathon arena tables.
* 3-way autofill across Table Number, Team Name, and Team Leader.
* Dedicated categories: Internet & Wi-Fi, Power & Sockets, Hardware Spares (Lab 104), and Mentor Assistance.
* Cooldown rate-limiting per device to prevent queue flooding.
* Optional photo/screenshot attachment for damaged hardware or error logs.

### 3. 🛡️ Organizer Command Center (`admin.html`)
* Real-time ticket triage with live SSE push stream and configurable audio alerts.
* 1-tap ticket claim and resolution with canned remarks.
* Role-Based Access Control (RBAC): Superadmin, Floor Volunteer, Tech Mentor.
* SLA Telemetry: Average response time, resolution time, and compliance tracking.
* Team roster access key management, audit trail logs, and CSV data export.

---

## 🎨 Official GITAM Brand Identity

Built in accordance with the official **GITAM Deemed to be University Brand Guidelines**:
* **Primary Brand Color**: GITAM Green (`#007366`)
* **Secondary / Accent**: Antique Beige (`#F4E4C9`)
* **Supporting Accents**: Kind Coral (`#DD736E`), Mellow Yellow (`#E0B541`), Wide Blue (`#5E95CD`)
* **Typography**: *Space Grotesk* (headings), *Inter* (body), and *JetBrains Mono* (code/metrics).

---

## ⚡ Quick Start

### 1. Launch the Server
```bash
python server.py
```
*(Runs natively on Python 3.8+ with zero pip dependencies)*

### 2. Access Portals
| Portal | URL | Description |
| :--- | :--- | :--- |
| **Competition Portal** | [http://localhost:8000/](http://localhost:8000/) | Landing page, team registration, prizes, gallery, updates |
| **Floor Helpdesk** | [http://localhost:8000/report.html](http://localhost:8000/report.html) | Table complaint reporting form |
| **Command Console** | [http://localhost:8000/admin.html](http://localhost:8000/admin.html) | Organizer triage dashboard & live feed |
| **Health Check** | [http://localhost:8000/api/health](http://localhost:8000/api/health) | API health & database status |
| **SLA Analytics** | [http://localhost:8000/api/analytics/sla](http://localhost:8000/api/analytics/sla) | SLA resolution & response metrics |
| **Announcements** | [http://localhost:8000/api/announcements](http://localhost:8000/api/announcements) | Live broadcast updates feed |
| **Registrations** | [http://localhost:8000/api/registrations](http://localhost:8000/api/registrations) | Registered teams list |

### 3. Run Automated System Verification Suite
```bash
python test_system.py
```
*(Executes 19 comprehensive end-to-end integration tests covering static routing, ticket submission, cooldown enforcement, RBAC, CSV export, announcements, team registration, and SLA analytics)*

---

## 🔑 Default Organizer Access Keys

| Role | Access Key | Permissions |
| :--- | :--- | :--- |
| **Lead Organizer (Superadmin)** | `SIH-OWNER-2026` | Full access, user creation, CSV export, audit trail |
| **Floor Volunteer (Alex)** | `VOL-ALEX-2026` | Claim tickets, update status, add resolution remarks |
| **Floor Volunteer (Priya)** | `VOL-PRIYA-2026` | Claim tickets, update status, add resolution remarks |
| **Tech Mentor (Dr. Ramesh)** | `MNT-RAMESH-2026` | Claim tickets, resolve technical and hardware issues |
| **Tech Mentor (Sarah)** | `MNT-SARAH-2026` | Claim tickets, resolve software and cloud issues |

---

## 📂 Repository Structure

```text
GITAMBlrSIH/
├── index.html                  # Main competition website & team registration
├── report.html                 # Floor helpdesk & issue submission portal
├── admin.html                  # Organizer Command Center & triage dashboard
├── server.py                   # Python standard-library HTTP + SSE + SQLite WAL server
├── server.js                   # Node.js alternative server implementation
├── db.py                       # SQLite database module, migrations & seeders
├── test_system.py              # Automated 19-stage verification test suite
├── package.json                # Project metadata & npm run scripts
├── css/
│   ├── theme.css               # Official GITAM University brand design tokens
│   ├── layout.css              # Grid system, shells, navigation, tabs
│   ├── components.css          # Form inputs, buttons, badges, steppers, toasts
│   └── competition.css         # Competition portal, prizes, gallery, countdown styling
├── js/
│   ├── admin.js                # Command Center queue management & SSE listeners
│   ├── participant.js          # Helpdesk form logic & autofill handlers
│   ├── api.js                  # Standardized REST API client
│   ├── config.js               # Global configuration, venues, and storage keys
│   ├── ui-fx.js                # Toast alerts, copy helpers, sound effects
│   └── audio.js                # Web Audio API notification chimes
├── images/
│   └── sih_logo_transparent.png# Official SIH transparent logo
├── COMMUNITY_STANDARDS.md      # Repository standards, tags, and GitHub profile
├── CONTRIBUTING.md             # Contributor guidelines and workflow
├── CODE_OF_CONDUCT.md          # Contributor Covenant v2.1
├── SECURITY.md                 # Vulnerability disclosure policy
└── LICENSE                     # Proprietary License (VDC GITAM University)
```

---

## 📄 License & Attribution

Restrictive Proprietary License. Copyright &copy; 2026 DhigveerrajuG.  
Developed by **DhigveerrajuG** for the **Venture Development Centre (VDC)**, **GITAM Deemed to be University, Bengaluru**. All Rights Reserved. See [LICENSE](LICENSE) for details.
