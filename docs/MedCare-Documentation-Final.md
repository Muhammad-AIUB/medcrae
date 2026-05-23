# MedCare — Patient Management Software
## Complete Project Documentation (Final)
### Design Session — April 4-8, 2026

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Requirements Summary](#2-requirements-summary)
3. [System Architecture](#3-system-architecture)
4. [Design Decisions & Revision History](#4-design-decisions)
5. [Application Flow](#5-application-flow)
6. [Screen Map](#6-screen-map)
7. [Design System](#7-design-system)
8. [Prescription Page — Complete Spec](#8-prescription-page)
9. [Patient Header Row](#9-patient-header-row)
10. [Left Column — Clinical Assessment](#10-left-column)
11. [Right Column — Prescription (Rx)](#11-right-column)
12. [Patient Settings Page](#12-patient-settings)
13. [Personalised Health Monitoring Page](#13-health-monitoring)
14. [OPD / IPD / Other Pages](#14-other-pages)
15. [Mobile Responsive Design](#15-mobile-design)
16. [Component Library](#16-component-library)
17. [Offline-First & Sync Architecture](#17-offline-sync)
18. [Security & RBAC](#18-security-rbac)
19. [Figma Implementation Notes](#19-figma-notes)
20. [Files Delivered](#20-files-delivered)
21. [Complete Revision History](#21-revision-history)

---

## 1. Project Overview

**Product Name:** MedCare
**Type:** Patient Management & Prescription Software
**Platforms:** Web browser, Android, iOS, Tablet, Desktop (PWA)
**Users:** Doctors, Assistants (N per doctor), Patients (with family members)
**Core Feature:** Prescription is the LANDING page after login

### Vision
A cross-platform, offline-first patient management system for OPD and IPD with:
- Template-based and manual prescription building
- Dynamic RBAC (Role-Based Access Control)
- Secure data sync across all devices
- Separate doctor and patient interfaces
- Live chat between doctor and patient
- Personalised health monitoring & disease surveillance
- Auto-calculated medicine costing

---

## 2. Requirements Summary

### Core Features (From Initial Brainstorm)
- Both OPD (Outpatient) and IPD (Inpatient) management
- Chamber prescription system for doctors
- Patient data management
- Works on browser and mobile — offline-first with sync
- Accessible on any device: iOS, Android, tablet, laptop, desktop
- Highest security for offline and online data
- Patient searchable by mobile number
- Separate Doctor and Patient interfaces
- Patient can add multiple family members
- Doctor: 1 account + N assistant accounts via dynamic RBAC
- Doctor controls patient data access/sharing
- Multiple prescription templates
- Data export with date range and permission controls
- Medicine alarm/reminder for patients + pharmacy integration
- Live chat (doctor-initiated)

### Design Preferences (User Selected)
- **Platform:** Both desktop and mobile simultaneously
- **Style:** Clean & Minimal (like Notion)
- **Priority:** Prescription page first, then OPD/IPD, RBAC, Patient app

---

## 3. System Architecture

```
┌─────────────────────────────────────────────────────┐
│                    USER LAYER                        │
│  Doctor  │  Assistant  │  Patient  │  Family Member  │
└─────────────────────┬───────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────┐
│           CROSS-PLATFORM (Offline-First PWA)         │
│  Web Browser │ Android │ iOS │ Tablet │ Desktop      │
└─────────────────────┬───────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────┐
│                   CORE MODULES                       │
│  OPD Flow │ IPD Flow │ Prescription Engine           │
│  Dynamic RBAC │ Live Chat │ Reminders                │
│  Patient Settings │ Personalised Health Monitoring   │
│  Auto Cost Calculator │ Template Manager             │
└─────────────────────┬───────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────┐
│              DATA AND SYNC LAYER                     │
│  Local DB (offline) │ Sync Engine │ Cloud DB         │
└─────────────────────┬───────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────┐
│  E2E Encryption │ Biometric Lock │ Audit Logs │ HIPAA│
└─────────────────────────────────────────────────────┘
```

---

## 4. Design Decisions & Revision History

### Key Decisions (Chronological)

**v1 — Initial brainstorm:**
- System architecture, screen map, module identification
- Dashboard-first approach with sidebar navigation

**v2 — Dashboard redesign:**
- Built doctor dashboard with OPD queue, IPD ward, quick prescription
- Desktop + mobile prototypes side by side

**v3 — Prescription as landing page:**
- USER REQUEST: "I want to see prescription page immediately after login"
- Removed dashboard as landing → Prescription is now first screen
- OPD, IPD, Settings moved to tab navigation

**v4 — Proper prescription format:**
- USER REQUEST: "This must be designed as common prescription format"
- Removed patient queue from left sidebar
- Two-column layout: Left = Clinical assessment, Right = Rx
- Patient info header row at top (name, age, gender, address, weight, date)

**v5 — Expandable field pattern:**
- USER REQUEST: "There will be no box, rather plus sign"
- Replaced text boxes with label + circular "+" button
- Clicking "+" opens inline panel with suggestions
- Added "History" field after Chief complaints
- Field order: Chief complaints → History → Investigation → On examination → Note → Provisional diagnosis → Associated illness → Final diagnosis

**v6 — Field clarifications:**
- USER REQUEST: "Left column investigation = report findings"
- "Investigation" renamed to "Investigation report findings" (results of tests done)
- "Advice test" renamed to "Advised tests / investigation" (ordering new tests)

**v7 — Figma integration attempt:**
- Attempted Figma MCP — discovered it's read-only
- Generated Figma spec PDF (10 pages)
- Created standalone HTML file for html.to.design plugin import

**v8 — Cost calculator + new sections:**
- USER REQUEST: "Add Total monthly cost box, Patient Settings tab, IDSP tab"
- Added auto-calculated "Total monthly cost" box in patient header
- Added drug prices to database (per tablet/capsule/bottle)
- Cost calculates based on dose frequency × duration × unit price
- Initially added Patient Settings and IDSP as nav tabs

**v9 — Move tabs to header row:**
- USER REQUEST: "No, I want Patient Settings and IDSP after Total monthly cost"
- Moved Patient Settings and IDSP from nav bar to patient header row as buttons
- Both show their content below the header (replacing prescription columns)
- Patient header stays visible when viewing these sections

**v10 — Rename IDSP:**
- USER REQUEST: "Change IDSP tab name to Personalised Health Monitoring"
- Renamed everywhere: button, page title, mobile header

**v11 — Remove AI assistant:**
- USER REQUEST: "Remove AI prescription assistance box"
- Removed AI bar from right column
- Right column now starts with template chips directly

---

## 5. Application Flow

### Navigation Structure
```
Top Nav Bar: [℞ Prescription] [OPD] [IPD] [Patients] [Chat] [Settings]

Patient Header Row (visible on Prescription, Pt Settings, Health Monitoring):
[Name] [Age] [Gender] [Address] [Weight] [Date] [Mobile] [৳ Cost] [Patient Settings] [Health Monitoring]
```

### Doctor Flow
```
Login → Prescription Page (LANDING)
  ├── Fill patient header
  ├── Clinical assessment (left column, + button pattern)
  ├── Prescription Rx (right column, templates + manual)
  ├── Click "Patient Settings" → patient-specific settings (below header)
  ├── Click "Personalised Health Monitoring" → disease surveillance (below header)
  └── Click nav tabs → OPD / IPD / Patients / Chat / Settings
```

### Prescription Workflow (Step by Step)
1. Fill patient header (name, age, gender, address, weight, date, mobile)
2. Total monthly cost auto-calculates as drugs are added
3. Click '+' on Chief complaints → type/pick suggestions → Done
4. Fill History, Investigation findings, Examination, etc.
5. Click a template (Fever+cold, Gastric, etc.) OR manually add drugs
6. Adjust dose/duration/instruction via dropdowns
7. Add Advice (expandable + field)
8. Add Advised tests / investigation (expandable + field)
9. Select follow-up (3d, 5d, 7d, 14d, 1mo, As needed)
10. Save & print prescription

---

## 6. Screen Map

### Doctor Screens

**Auth:** Login / Registration, Role selection

**Prescription (LANDING):**
- Patient header with cost calculator
- Two-column: Clinical assessment (left) + Rx (right)
- Patient Settings (accessed via header button)
- Personalised Health Monitoring (accessed via header button)

**Nav Tabs:**
- OPD Queue — Token system, patient list, walk-in management
- IPD Ward — Bed management, daily rounds, discharge summaries
- Patients — Search by mobile, patient history, family members
- Chat — Encrypted doctor-patient messaging
- Settings — RBAC, assistants, templates, export, security

### Patient Screens (to be designed):
- Patient Home, Medicine Reminders, Prescription History, Chat, Pharmacy

---

## 7. Design System

### Colors (Figma Local Variables)

| Variable | Hex | Usage |
|----------|-----|-------|
| primary/50 | #E1F5EE | Light backgrounds, hover, selected |
| primary/100 | #9FE1CB | Active borders |
| primary/400 | #1D9E75 | Primary buttons, active nav, links |
| primary/600 | #0F6E56 | Button hover, active text |
| primary/800 | #085041 | Dark text on light primary bg |
| warning/50 | #FAEEDA | Warning badge bg, waiting |
| warning/400 | #EF9F27 | Warning icons |
| warning/800 | #854F0B | Warning text |
| danger/50 | #FCEBEB | Error bg, urgent, allergy |
| danger/400 | #E24B4A | Error icons, delete |
| danger/800 | #A32D2D | Error text |
| info/50 | #E6F1FB | Info badge bg, discharge |
| info/400 | #378ADD | Info icons, links |
| info/800 | #185FA5 | Info text |
| neutral/0 | #FFFFFF | Card bg, input bg |
| neutral/50 | #F7F7F5 | Page background |
| neutral/100 | #F0F0EE | Stat card bg, tag bg |
| neutral/200 | #E5E5E3 | Default borders (0.5px) |
| neutral/300 | #D4D4D2 | Hover borders, dashed |
| neutral/500 | #999999 | Placeholder text |
| neutral/600 | #6B6B6B | Secondary text, labels |
| neutral/800 | #333333 | Body text |
| neutral/900 | #1A1A1A | Headings, primary text |

### Typography
**Font:** DM Sans (Google Fonts) — fallback: Outfit, system-ui

| Style | Size | Weight | Usage |
|-------|------|--------|-------|
| Display | 20px | 500 | Page titles |
| Title | 15-16px | 500 | Section heads, brand |
| Subtitle | 13-14px | 500 | Card titles, names |
| Body | 12-13px | 400 | General text |
| Caption | 11px | 400 | Secondary info |
| Micro | 10px | 400 | Badges, pills |
| Field label | 10px | 600 | UPPERCASE form labels |
| Tiny | 9px | 400 | Mobile nav labels |

### Spacing Scale
2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28 px

### Border Radius
4px (tags) → 6px (buttons, inputs) → 8px (small cards) → 10px (cards) → 12px (main cards) → 50% (circles)

### Borders
- Default: 0.5px solid #E5E5E3
- Active: 0.5px solid #1D9E75
- Dashed: 1px dashed #D4D4D2

---

## 8. Prescription Page — Complete Spec

### Desktop Layout (1440 × 900)
```
┌──────────────────────────────────────────────────────────────┐
│ [M+] MedCare  [℞ Prescription] [OPD] [IPD] [Patients] ...   │  48px nav
├──────────────────────────────────────────────────────────────┤
│ [Name] [Age] [M/F] [Address] [Wt] [Date] [Mobile]           │
│ [৳ Total Cost]  [Patient Settings]  [Health Monitoring]      │  Header
├─────────────────────────┬──┬─────────────────────────────────┤
│ Clinical assessment     │  │ Prescription                    │
│                         │  │                                 │
│ Chief complaints     +  │  │ [Templates: Fever+cold ...]     │
│ History              +  │  │                                 │
│ Investigation report +  │  │ ℞              [+ Add drug]     │
│ On examination       +  │  │ 1. Paracetamol  [dose][dur]    │
│ Note                 +  │  │ 2. Cetirizine   [dose][dur]    │
│ Provisional dx       +  │  │ 3. Amoxicillin  [dose][dur]    │
│ Associated illness   +  │  │                                 │
│ Final diagnosis      +  │  │ Advice                      +  │
│                         │  │ Advised tests              +   │
│                         │  │ Follow-up: [5 days]            │
├─────────────────────────┴──┴─────────────────────────────────┤
│ [Save & print prescription]  [Save template]  [Preview PDF]  │
└──────────────────────────────────────────────────────────────┘
```

---

## 9. Patient Header Row

### Fields (left to right)
| Field | Width | Type |
|-------|-------|------|
| Patient name | flex 1 1 180px | Text input |
| Age | 55px fixed | Text input |
| Gender | 78px fixed | Select (Male/Female/Other) |
| Address | flex 1 1 160px | Text input |
| Weight | 60px fixed | Text input (kg) |
| Date | 120px fixed | Date input |
| Mobile | 140px fixed (desktop only) | Text input |
| Total monthly cost | 150px fixed | Auto-calculated display (৳) |
| Patient Settings | auto | Button (blue when active) |
| Personalised Health Monitoring | auto | Button (amber when active) |

### Total Monthly Cost — Calculation Logic
```
For each drug in Rx:
  1. Parse dose: "1+0+1" → 2 tablets/day, "1+1+1" → 3/day
  2. Parse duration: "5 days" → 5, "30 days" → 30, "Continue" → 30
  3. For tablets/capsules: cost = price × perDay × days
  4. For syrups (ml): cost = price × bottles needed
  5. Total = sum of all drugs
```

### Drug Price Database (৳ per unit)
| Drug | Price/unit |
|------|-----------|
| Tab. Paracetamol 500mg | ৳1.5 |
| Cap. Amoxicillin 500mg | ৳4.0 |
| Cap. Omeprazole 20mg | ৳3.5 |
| Tab. Metformin 500mg | ৳2.5 |
| Tab. Amlodipine 5mg | ৳3.0 |
| Tab. Cetirizine 10mg | ৳2.0 |
| Tab. Azithromycin 500mg | ৳12.0 |
| Tab. Montelukast 10mg | ৳8.0 |
| Tab. Pantoprazole 40mg | ৳4.0 |
| Tab. Losartan 50mg | ৳5.0 |
| Cap. Doxycycline 100mg | ৳3.5 |
| Fluticasone nasal spray | ৳180.0 |
| Syp. Ambroxol 30mg/5ml | ৳45.0 |
| Tab. Domperidone 10mg | ৳2.0 |
| Tab. Diclofenac 50mg | ৳2.5 |
| Tab. Levofloxacin 500mg | ৳8.0 |
| Tab. Atorvastatin 10mg | ৳5.0 |
| Tab. Clopidogrel 75mg | ৳6.0 |

---

## 10. Left Column — Clinical Assessment

### Expandable Field Pattern (the + button)
- **Collapsed (empty):** Label (12px, weight 500) + circular '+' button (22×22px, border 1px #D4D4D2)
- **Collapsed (has items):** Label + inline tags (11px, bg #F0F0EE, radius 4px) + small '+' (18×18px)
- **Expanded panel:** bg #FFF, border 0.5px, radius 8px, shadow 0 2px 8px rgba(0,0,0,0.06)
  - Added items as green tags (bg #E1F5EE, color #0F6E56)
  - Input + Add button + Done button
  - Smart suggestion chips (context-aware based on other fields)

### Fields (in order)

**1. Chief complaints**
Suggestions: Fever for _ days, Headache, Body ache, Running nose, Cough, Sore throat, Abdominal pain, Chest pain, Shortness of breath, Vomiting, Diarrhea, Burning urination, Back pain, Joint pain, Skin rash, Dizziness, Loss of appetite, Weight loss, Fatigue, Palpitation

**2. History**
Suggestions: H/O fever for 3 days, H/O similar episodes before, No significant past history, Known diabetic, Known hypertensive, H/O drug allergy, Surgical history, Family history DM/HTN, No H/O TB Asthma Epilepsy, Non-smoker non-alcoholic

**3. Investigation report findings** (RESULTS of tests already done)
Suggestions: CBC — WBC: _/cumm Hb: _g/dL, CBC — normal, CRP — elevated, RBS — _ mg/dL, Chest X-ray — normal, Chest X-ray — bilateral infiltrates, ECG — normal sinus rhythm, USG abdomen — fatty liver, Dengue NS1 — positive/negative, Blood culture — no growth

**4. On examination**
Suggestions: Temp: _°F, BP: _/_ mmHg, Pulse: _/min, SpO2: _%, Throat — congested, Lungs — clear, Lungs — bilateral crepts, Abdomen — soft non-tender, CVS — S1S2 normal, No lymphadenopathy, No pallor icterus cyanosis

**5. Note**
Suggestions: Patient advised rest, Review after investigation, Referred to specialist, Monitor blood sugar, Watch for warning signs, Emergency visit if worsens

**6. Provisional diagnosis**
Suggestions: Acute viral fever, URTI, Acute gastroenteritis, UTI, LRTI/Pneumonia, Dengue fever, Typhoid, GERD, Hypertension, Type 2 DM, Bronchial asthma, Migraine

**7. Associated illness**
Suggestions: Diabetes mellitus, Hypertension, Bronchial asthma, COPD, IHD, Hypothyroidism, CKD, Obesity, None

**8. Final diagnosis**
Suggestions: Acute viral upper respiratory infection, Community-acquired pneumonia, Dengue fever NS1 positive, Peptic ulcer disease, Uncontrolled T2DM

### Smart Suggestion System
- Context-aware: "fever" in complaints → boosts fever-related suggestions in History, Investigation, Diagnosis
- Already-added items filtered out
- Free text always available

---

## 11. Right Column — Prescription (Rx)

### Elements (top to bottom)

**1. Template chips** (NO AI assistant box — removed in v11)
- Horizontal row: Fever + cold, Gastric, Hypertension, Diabetes
- Active: bg #E1F5EE, border #1D9E75, color #0F6E56

**2. ℞ symbol + Add drug button**
- Large italic ℞ (22px, color #1D9E75)
- Dashed "+ Add drug" button → opens drug picker modal

**3. Drug list**
- Numbered items: "1. Tab. Paracetamol 500mg"
- Each drug has 3 dropdowns:
  - Dose: 1+0+0, 0+0+1, 1+0+1, 1+1+1, 1+1+1+1, ½+0+½, 5ml, 10ml, As needed
  - Duration: 3 days, 5 days, 7 days, 10 days, 14 days, 21 days, 30 days, Continue
  - Instruction: Before meal, After meal, Before meal (30 min), Empty stomach, Morning, At night, SOS
- Remove × button per drug

**4. Advice** (expandable + field)
Suggestions: Rest for 3 days, Drink plenty of fluids, Avoid cold water, Avoid oily/spicy food, Light diet, Regular exercise, Monitor blood sugar, Follow medication schedule, Emergency visit if worsens

**5. Advised tests / investigation** (expandable + field — orders NEW tests)
Suggestions: CBC, CRP, ESR, RBS, FBS, HbA1c, Lipid profile, LFT, RFT, Urine R/E, Chest X-ray PA, ECG, USG abdomen, Blood culture, Thyroid profile, D-dimer, Troponin I, PT/INR, APTT

**6. Follow-up selector**
Options: 3 days, 5 days, 7 days, 14 days, 1 month, As needed

### Important Distinction
- **LEFT column "Investigation report findings"** = Recording RESULTS (e.g., "CBC — Hb: 11.2g/dL")
- **RIGHT column "Advised tests / investigation"** = ORDERING tests (e.g., "CBC", "CRP")

---

## 12. Patient Settings Page

Accessed via **"Patient Settings" button** in patient header row (not a nav tab).
Shows content below the patient header, replacing prescription columns.

### Options
| Setting | Description |
|---------|-------------|
| Data access permissions | Control which data patient can view |
| Family member access | Manage family members' record access |
| Medicine reminders | Configure alarm/reminder schedule |
| Pharmacy preference | Set preferred pharmacy |
| Chat permissions | Enable/disable live chat |
| Export permissions | Allow/restrict data export |
| Notification preferences | Email, SMS, in-app settings |

---

## 13. Personalised Health Monitoring Page

Accessed via **"Personalised Health Monitoring" button** in patient header row.
Shows content below the patient header.

### Stats Cards
- Active alerts (Dengue, Typhoid, Viral fever)
- This week's cases (47, ↑12%)
- Reports submitted (12, all up to date)

### Features
| Feature | Description |
|---------|-------------|
| Disease trend analysis | Weekly, monthly, seasonal patterns |
| IDSP Form P/L/S reporting | Presumptive, lab-confirmed, syndromic forms |
| Outbreak detection | Auto alerts when cases exceed threshold |
| Area-wise mapping | Geographic heatmap by patient address |
| Vaccination tracking | Immunization coverage and pending |
| Export IDSP data | Reports for health authorities |

---

## 14. OPD / IPD / Other Pages (Placeholders)

### OPD Queue
- Stats: Total today, Completed, Waiting
- Patient list: avatar, name, phone, type, token
- "Prescribe" button → jumps to Prescription page

### IPD Ward
- Stats: Total beds, Occupied, Critical, Discharge
- Patient list: bed number, name, diagnosis, status
- "Rounds" button per patient

### Settings
- Profile, Assistants & RBAC, Templates, Data export, Sharing, Security, Offline/sync

### Chat
- E2E encrypted doctor-patient messaging

---

## 15. Mobile Responsive Design

### Mobile (375 × 812)
- Top bar: Logo + page title + avatar
- Content: Stacked vertically (no two-column)
- Clinical assessment + Prescription stack vertically
- Patient header fields wrap aggressively
- Templates: horizontal scroll
- Drug picker: bottom sheet modal
- Bottom nav: Rx, OPD, IPD, Chat, More

### Patient Header on Mobile
- Same fields but wrapped
- Mobile number hidden (accessible via search)
- Cost box + Patient Settings + Health Monitoring buttons wrap to second row

---

## 16. Component Library

### Components List
1. **Top nav bar** — 48px, 6 tabs, search, avatar
2. **Patient header row** — Input fields + cost box + action buttons
3. **Expandable field** — Label + "+" button → inline panel with suggestions
4. **Template chips** — Horizontal selectable buttons
5. **Drug item** — Numbered name + 3 dropdowns + remove button
6. **Drug picker modal** — Search + scrollable list (desktop: centered, mobile: bottom sheet)
7. **Status pills** — In progress, Waiting, Urgent, Stable, Critical, Discharge
8. **Follow-up selector** — Chip buttons
9. **Action bar** — Save & print (primary) + Save template + Preview PDF
10. **Mobile bottom nav** — 5 tabs with icons
11. **Settings list item** — Icon + title + description + arrow
12. **Stat card** — Label + large number + change indicator

---

## 17. Offline-First & Sync Architecture

- **Local storage:** IndexedDB (web), SQLite (mobile)
- **Sync strategy:** Queue-based — changes queued offline → pushed online
- **Conflict resolution:** Last-write-wins with timestamps
- **Data:** Each record has UUID + version number

---

## 18. Security & RBAC

### Security
- E2E encryption at rest and in transit
- Biometric/PIN lock on mobile
- Encrypted local storage
- Audit logs for all access
- HIPAA-ready

### Dynamic RBAC
- Doctor creates custom roles (Senior Assistant, Receptionist, Intern)
- Granular permissions per role
- Patient access also role-based
- Permissions modifiable at any time

---

## 19. Figma Implementation Notes

### Figma MCP = Read-Only
The Figma MCP tools cannot create designs. Available tools: get_metadata, get_design_context, get_variable_defs, get_screenshot, create_design_system_rules.

### How to Import Designs into Figma
1. Install "html.to.design" plugin in Figma
2. Use the **File** or **Editor** tab in the plugin
3. Upload/paste the `docs/design/medcare-desktop.html` file
4. Plugin converts HTML → native Figma frames

### Figma File Structure (Recommended Pages)
1. Design System — Colors, typography, spacing
2. Login — Desktop + Mobile
3. Prescription — Desktop (1440×900) — MAIN
4. Prescription — Mobile (375×812)
5. Patient Settings — Desktop
6. Health Monitoring — Desktop
7. OPD / IPD — Desktop
8. Settings — Desktop
9. Patient App — Mobile

---

## 20. Files Delivered

| File | Description |
|------|-------------|
| `src/medcare-complete.jsx` | Current complete React prototype |
| `archive/prototypes/medcare-prescription-v2.jsx` | Earlier interactive prescription prototype |
| `docs/design/medcare-desktop.html` | Standalone HTML for Figma import via html.to.design |
| `docs/design/medcare-figma-spec.pdf` | 10-page design spec with all colors, sizes, spacing, components |
| `archive/prototypes/medcare-doctor-dashboard.jsx` | v1 — dashboard-first design (superseded) |
| `archive/prototypes/medcare-app.jsx` | v3 — prescription landing with queue sidebar (superseded) |
| `docs/MedCare-Documentation-Final.md` | This file — complete project documentation |

---

## 21. Complete Revision History

| Version | Date | Changes |
|---------|------|---------|
| v1 | Apr 4 | Initial brainstorm, architecture, screen map |
| v2 | Apr 4 | Dashboard-first design with sidebar nav |
| v3 | Apr 4 | Prescription as landing page, tabs for OPD/IPD |
| v4 | Apr 4 | Removed queue sidebar, proper two-column prescription format |
| v5 | Apr 5 | Added History field, expandable + button pattern (no boxes) |
| v6 | Apr 5 | "Investigation" → "Investigation report findings", "Advice test" → "Advised tests / investigation" |
| v7 | Apr 5 | Figma spec PDF, HTML file for plugin import |
| v8 | Apr 8 | Full documentation zip v1 |
| v9 | Apr 8 | Added Total monthly cost box with auto-calculation, Patient Settings tab, IDSP tab |
| v10 | Apr 8 | Moved Patient Settings & IDSP from nav to patient header row as buttons |
| v11 | Apr 8 | Renamed IDSP → "Personalised Health Monitoring" |
| v12 | Apr 8 | Removed AI prescription assistant box from right column |
| v13 | Apr 8 | Final documentation + zip (this version) |

---

*Generated by Claude (Anthropic) during MedCare design session, April 4-8, 2026*
*Total revisions: 13 | Total files: 6 | Design style: Clean & Minimal*
