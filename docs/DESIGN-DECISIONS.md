# MedCare — Design Decisions Log

## Architecture Decisions

### 1. Prescription as Landing Page (not Dashboard)
**Decision:** After login, doctors land directly on the Prescription page.
**Reason:** Doctors spend 90%+ of their time writing prescriptions. A dashboard adds an unnecessary click.

### 2. Two-Column Prescription Layout
**Decision:** Left column (0.6fr) for clinical assessment, right column (1.4fr) for prescription.
**Reason:** Mimics traditional prescription pad layout. Left narrower because it's mostly tags/chips.

### 3. Popup Modals for Left Column Fields
**Decision:** Clicking "+" on any left column field opens a centered popup modal.
**Reason:** The left column is narrow. Inline expansion cramped the UI. Modals give full-width editing space.

### 4. Custom Popups for Investigation & On Examination
**Decision:** Investigation and O/E get specialized structured popups instead of tag-based modals.
**Reason:** These require structured data entry (numbers, units, dropdowns, conversions).

### 5. Investigation is Date-Aware
**Decision:** Every investigation result is tagged with a date. Auto-saves on date change.
**Reason:** Lab results from different dates need to be tracked separately for longitudinal analysis.

### 6. Dual-Unit Auto-Conversion
**Decision:** Tests with multiple units show side-by-side inputs with auto-conversion.
**Reason:** Different labs report in different units (mg/dL vs µmol/L). Auto-conversion prevents errors.

### 7. Patient Header is Read-Only
**Decision:** Name, age, gender, etc. on the prescription page are read-only. Editable only from Patient Settings.
**Reason:** Prevents accidental modification during prescription writing. Settings is the single source of truth.

### 8. Report Image Upload per Test
**Decision:** Each investigation test has "Add report image" instead of just text entry.
**Reason:** In Bangladesh, patients often bring paper lab reports. Photographing them is faster than typing.

### 9. Follow-up with Mandatory Reminder
**Decision:** Follow-up = number + day/month + mandatory checkbox.
**Reason:** Doctors need flexible follow-up (7 days, 3 months). Mandatory triggers patient notification.

### 10. Family Tree with Auto-Sex
**Decision:** Adding Father/Brother/Son auto-sets sex to Male. Mother/Sister/Daughter to Female.
**Reason:** Reduces data entry. Sex is deterministic from relation in these cases.

## Technical Decisions

### No Optional Chaining (?.)
The artifact renderer's Babel doesn't support optional chaining. All `?.` replaced with `&&` patterns.

### Inner Components as Functions
`{InvestigationPopup()}` instead of `<InvestigationPopup />` to avoid React #310 (too many re-renders).

### Static Data Outside Component
`INV_CATS`, `drugDB`, `templateRx`, `suggestionDB` declared outside the component to prevent re-creation on every render.

### All useState at Top
React requires hooks in consistent order. All state declarations grouped at top of component.

## Color System
```
Primary:  #1D9E75 (green) — buttons, active states, highlights
Warning:  #EF9F27 (amber) — medium-jump calendar buttons, warnings
Danger:   #E24B4A (red)   — year-jump buttons, critical alerts, mandatory
Info:     #378ADD (blue)   — month-jump buttons, previous results, info
Neutral:  #333→#FFF        — text, borders, backgrounds
```

## Bangladesh-Specific Features
- 64 districts with type-to-search
- 11-digit mobile numbers (no signs)
- ৳ (Taka) currency for costs and income
- South Asian first in ethnicity dropdown
- Islam first in religion dropdown
- Bangla-relevant drug database with local prices
