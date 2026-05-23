# MedCare — Patient Management & Prescription System

## Overview
MedCare is a cross-platform (web/mobile/tablet) patient management and prescription system designed for doctors and their assistants. Built as an offline-first PWA with a clean, minimal Notion-like interface.

**Primary color:** `#1D9E75`  
**Landing page:** Prescription (not dashboard)  
**Target users:** Doctors, Assistants, Patients

---

## Quick Start

### Run in Claude.ai
Upload `src/medcare-complete.jsx` as an artifact — it renders instantly.

### Run locally
1. Serve the project root with `npx serve .`
2. Visit `http://localhost:3000`

---

## Features

### Login Page
- Mobile/email + Password fields
- "Remember me" checkbox (default checked)
- "Forgot password?" link
- "Sign in as Doctor" button
- "Patient? Sign in here" link
- Footer: Offline-ready · Encrypted · HIPAA compliant

### Navigation
```
Top Nav: [℞ Prescription] [OPD] [IPD] [Patients] [Chat] [Settings]
```

### Patient Header (READ-ONLY on prescription page)
All fields are display-only — editable ONLY from Patient Settings:
- Patient Name, Age, Gender, Address, Weight, Date, Mobile
- Total Monthly Cost (auto-calculated from prescriptions, ৳ currency)
- [Patient Settings] button → opens settings with 4 tabs
- [Personalised Health Monitoring] button → IDSP features

---

## Prescription Page (Two-Column Layout)

### Left Column (0.6fr) — Clinical Assessment
9 expandable fields, each opens a **popup modal** on click:

1. **Chief complaints** — suggestions: Fever, Headache, Cough, etc.
2. **History** — H/O fever, Known diabetic, Surgical history, etc.
3. **Investigation report findings** — *CUSTOM POPUP* (see below)
4. **Drug history** — Current medications, self-medication notes
5. **On examination** — *CUSTOM POPUP* (see below)
6. **Note / plan** — Patient advised rest, Referred to specialist, etc.
7. **Provisional diagnosis** — Acute viral fever, URTI, Dengue, etc.
8. **Associated illness** — DM, HTN, Asthma, CKD, etc.
9. **Final diagnosis** — Community-acquired pneumonia, etc.

### Right Column (1.4fr) — Prescription
- **Template chips:** Fever+cold, Gastric, Hypertension, Diabetes
- **℞ Drug list** with dropdowns:
  - Dose: 1+0+1, 1+1+1, ½+0+½, 5ml, 10ml, As needed
  - Duration: 3-30 days, Continue
  - Instruction: Before/After meal, Morning, At night, SOS
- **Advice** — expandable field with suggestions
- **Advised tests / investigation** — expandable field
- **Follow-up** — Number input + Day/Month radio + Mandatory checkbox
  - Mandatory = reminder 2 days before follow-up date

### Bottom Bar
- "Save & print prescription" button
- "Preview PDF" button
- **"Notifications and updates, suggestions and chats"** bar with color-coded alerts

---

## Investigation Report Findings Popup

### Calendar (top of popup)
- **DD/MM/YYYY** date display with day name
- Date 1 always starts from correct column (Sun-Sat)
- Today highlighted green
- Navigation: `-1Y` `-5M` `-3M` `-1M` (left) | `+1M` `+3M` `+5M` `+1Y` (right)
  - Color-coded: red=year, amber=multi-month, blue=single-month
- **Click month name** → dropdown of all 12 months
- **Scroll mouse wheel on year** → changes year up/down
- "Today" button resets to current date

### Search Bar
- Searches test names across ALL 15 categories
- Shows matching tests as clickable chips with category name
- Click → jumps to that category

### Date-Aware Auto-Save
- Values auto-save when date changes
- Values auto-save when popup closes
- Result format: `DD/MM/YYYY:TestName:Field:ValueUnit`
- Example: `12/04/2026:CBC:Hb:12g/dL,WBC:8000cells/uL`

### 15 Investigation Categories

| # | Category | Tests |
|---|----------|-------|
| 1 | Hematology | CBC (15 params), ESR, PT/INR, APTT, Fibrinogen, D-dimer, Iron studies, B12, Folate, Bone marrow |
| 2 | LFT / Liver | ALT, AST, ALP, Bilirubin (T/D/I), Albumin, Globulin, HBsAg, HBeAg, HBV DNA, HCV, Ascites fluid |
| 3 | RFT / Renal | Creatinine, Electrolytes (Na/K/Cl/HCO3), BUN, eGFR |
| 4 | Cardiology | Lipid profile (6 params), Trop I, hs-Trop I, CK-MB, BNP |
| 5 | Infectious Disease | Blood/Urine culture, Widal, Dengue, Malaria, TB GeneXpert, HIV, Urine R/E, Stool R/E, CRP, Procalcitonin |
| 6 | Autoimmune | ANA, Anti-dsDNA, Anti-Sm, SSA/SSB, Scl-70, Jo-1, TPO, ASMA, pANCA, cANCA |
| 7 | Rheumatology | RF, Anti-CCP, HLA-B27, C3, C4, Uric acid |
| 8 | Endocrinology | TSH, FT3, FT4, RBS, FBS, HbA1c, Cortisol, Vitamin D, Calcium, PTH, Prolactin |
| 9 | Tumor Markers | AFP, CEA, CA 19-9, CA 125, PSA, Beta-HCG |
| 10 | Imaging / Histo | X-ray, USG, CT, MRI, MRCP, ECG, Echo, Histopathology, Endoscopy, FibroScan |
| 11 | Special Scores | Child-Pugh, MELD, MELD-Na, Hepatic Encephalopathy, GCS |
| 12 | Neurology | EEG, EMG/NCS, CSF analysis |
| 13 | Ophthalmology | Visual acuity, IOP, Fundoscopy, Slit lamp, OCT |
| 14 | Dermatology | Skin biopsy, KOH, Wood lamp |
| 15 | Reproductive | FSH, LH, Estradiol, Testosterone, Beta-HCG, AMH, Pap smear |

### Field Types (from Excel color coding)
- **Yellow (Number):** Decimal input, some with dual-unit auto-conversion
- **Green (Dropdown):** Select menus (Positive/Negative, etc.)
- **Blue (Text):** Free text for reports/findings

### Dual-Unit Conversions
| Test | Unit 1 | Unit 2 | Formula |
|------|--------|--------|---------|
| Bilirubin | mg/dL | µmol/L | ×17.1 |
| Creatinine | mg/dL | µmol/L | ×88.42 |
| Albumin | g/dL | g/L | ×10 |
| HBV DNA | IU/mL | C/mL | ×5.6 |
| HCV RNA | IU/mL | C/mL | ×4.4 |
| Lipids (TC/LDL/HDL) | mg/dL | mmol/L | ×0.02586 |
| Triglycerides | mg/dL | mmol/L | ×0.01129 |
| S. Iron | µg/dL | µmol/L | ×0.179 |
| Glucose (RBS/FBS) | mg/dL | mmol/L | ×0.0555 |
| Vitamin D | ng/mL | nmol/L | ×2.496 |
| Cortisol | µg/dL | nmol/L | ×27.59 |
| Testosterone | ng/dL | nmol/L | ×0.0347 |
| Uric acid | mg/dL | µmol/L | ×59.48 |
| Calcium | mg/dL | mmol/L | ×0.2495 |
| Fibrinogen | g/L | mg/L | ×100 |

### Report Image Upload
Each test has "Add report image" button:
- Desktop: Opens file picker for images
- Mobile: Camera capture (rear camera) or gallery

### Previous Results History
Below each test's input fields, all previous entries are shown:
```
prev: 12/04/2026:ALT/SGPT:555U/L
prev: 05/03/2026:ALT/SGPT:320U/L
```

---

## On Examination Popup

Structured form from `on_examination_Disease_history.xlsx`:

### Anthropometry
- Age, DOB, Blood group (A+/A-/B+/B-/AB+/AB-/O+/O-/Other)
- Height: cm ↔ ft/in (auto-convert: `ft×30.48 + in×2.54 = cm`)
- Weight: lb ↔ kg (auto-convert: `lb×0.453592 = kg`)
- **BMI** (auto): color-coded (green normal, amber underweight, red overweight)
- **Ideal Body Weight** (auto): `19.5×(h/100)² to 25×(h/100)²`

### Vitals
- Systolic BP, Diastolic BP
- **MAP** (auto): `[SBP + (2×DBP)] / 3`
- Pulse (b/m) + note
- Respiratory rate, SpO2

### Clinical Findings
- Anaemia (+/++/+++)
- Jaundice (+/++/+++)
- Ascites (Absent/Mild/Moderate/Huge)
- Auscultation of Heart, Lung
- Special note

### History
- Disease history
- Surgical / intervention history

---

## Patient Settings (4 Tabs)

### Tab 1: Patient Information
From `patient_information.docx`:
- Name*, DOB (calendar), Age* (auto from DOB or manual), Sex*
- Ethnicity (15 options, South Asian first), Religion
- Patient mobile* (11 digit), Spouse mobile, 1st degree relative* + relation
- Monthly income (৳)
- District (type-to-search, all 64 Bangladesh districts)
- Full address
- **Picture** — photo upload with preview
- **Tags** — VIP, Chronic, Elderly, Diabetic, etc. with quick-tap suggestions
- "Save patient info" → updates read-only header fields

### Tab 2: Data Security Level
Disabled / coming soon

### Tab 3: Supervising Doctor List
Doctors with role (Primary/Consultant/Referred), specialty, status

### Tab 4: Family Tree
From `family_tree.docx`:
- Patient summary at top (name, mobile, NID, sex)
- 7 add buttons: Spouse, Father, Mother, Brother, Sister, Son, Daughter
- Sex auto-set: Father/Brother/Son=Male, Mother/Sister/Daughter=Female
- Popup form: Name, Mobile (11 digit), NID, Sex
- Color-coded relation pills, removable members

---

## Other Pages

### OPD
- Stats: Total today, Completed, Waiting
- Patient queue with "Prescribe" button → fills patient header, opens Rx page

### IPD
- Bed management with status pills: Stable, Observation, Critical, Discharge

### Personalised Health Monitoring
- Disease trend analysis, IDSP reporting, Outbreak detection
- Area-wise mapping, Vaccination tracking, Export

### Settings
- Profile, Assistants & RBAC, Templates, Data export, Sharing, Security, Offline/sync

---

## Drug Database (18 drugs with ৳ prices)
Auto-cost calculation: `dose frequency × duration × unit price`

---

## Technical Notes
- No optional chaining (`?.`) — breaks artifact renderer's Babel
- Inner components called as functions not JSX to avoid React #310 error
- Static data declared outside component (INV_CATS, drugDB, templateRx, etc.)
- All state declarations at top of component together
- File: ~1800 lines, single-file React component

---

## File Structure
```
medcare-final/
├── README.md                         — Project overview and quick start
├── index.html                        — Standalone browser runner
├── src/
│   └── medcare-complete.jsx          — Current complete React prototype
├── docs/
│   ├── DESIGN-DECISIONS.md           — Architecture and design decisions
│   ├── MedCare-Documentation-Final.md — Full product documentation
│   └── design/
│       ├── medcare-desktop.html      — Figma import HTML
│       └── medcare-figma-spec.pdf    — Visual design spec
├── archive/
│   └── prototypes/                   — Superseded JSX prototypes
└── .claude/
    └── launch.json                   — Local launch configuration
```
