import { useState, useRef, useEffect } from "react";

const C = {
  pri: { 50: "#E1F5EE", 100: "#9FE1CB", 400: "#1D9E75", 600: "#0F6E56", 800: "#085041" },
  warn: { 50: "#FAEEDA", 400: "#EF9F27", 800: "#854F0B" },
  danger: { 50: "#FCEBEB", 400: "#E24B4A", 800: "#A32D2D" },
  info: { 50: "#E6F1FB", 400: "#378ADD", 800: "#185FA5" },
  n: { 0: "#FFF", 50: "#F7F7F5", 100: "#F0F0EE", 200: "#E5E5E3", 300: "#D4D4D2", 500: "#999", 600: "#6B6B6B", 800: "#333", 900: "#1A1A1A" },
};

// Suggestion database — grows based on what doctor types
const suggestionDB = {
  "Chief complaints": [
    "Fever for _ days", "Headache", "Body ache", "Running nose", "Cough for _ days",
    "Sore throat", "Abdominal pain", "Chest pain", "Shortness of breath", "Vomiting",
    "Diarrhea for _ days", "Burning urination", "Back pain", "Joint pain", "Skin rash",
    "Dizziness", "Loss of appetite", "Weight loss", "Fatigue", "Palpitation",
  ],
  "History": [
    "H/O fever for 3 days", "H/O cough with expectoration", "H/O similar episodes before",
    "No significant past history", "Known diabetic for _ years", "Known hypertensive",
    "H/O drug allergy — ", "Surgical history — ", "Family history — DM/HTN",
    "No H/O TB, Asthma, Epilepsy", "Non-smoker, non-alcoholic", "Smoker — _ pack years",
    "Immunization up to date", "H/O recent travel", "H/O contact with TB patient",
  ],
  "Investigation report findings": [
    "CBC — WBC: _/cumm, Hb: _g/dL, Plt: _", "CBC — normal", "CRP — _ mg/L (elevated)",
    "CRP — normal", "ESR — _ mm/hr", "RBS — _ mg/dL", "FBS — _ mg/dL", "HbA1c — _%",
    "Lipid profile — TC: _, LDL: _, HDL: _, TG: _", "LFT — SGPT: _, SGOT: _, Bilirubin: _",
    "RFT — Creatinine: _, BUN: _", "Urine R/E — normal", "Urine R/E — pus cells: _/hpf",
    "Chest X-ray — normal", "Chest X-ray — bilateral infiltrates", "ECG — normal sinus rhythm",
    "ECG — ST changes", "USG abdomen — normal", "USG abdomen — fatty liver",
    "Dengue NS1 — positive", "Dengue NS1 — negative", "Widal — positive (TO: _, TH: _)",
    "Blood culture — no growth", "Blood culture — _ isolated", "Thyroid — TSH: _ mIU/L",
    "Sputum AFB — negative", "CT scan — ", "MRI — ", "ECHO — EF: _%",
  ],
  "On examination": [
    "Temp: _°F", "BP: _/_ mmHg", "Pulse: _/min", "SpO2: _%", "RR: _/min",
    "Throat — congested", "Throat — normal", "Lungs — clear", "Lungs — bilateral crepts",
    "Abdomen — soft, non-tender", "Abdomen — tender in epigastric region",
    "CVS — S1S2 normal", "CNS — intact", "No lymphadenopathy", "No pallor, icterus, cyanosis",
    "Pedal edema present", "JVP not raised", "Hepatomegaly", "Splenomegaly",
  ],
  "Note": [
    "Patient advised rest", "Review after investigation", "Referred to specialist",
    "Counsel regarding diet", "Explained prognosis", "Monitor blood sugar",
    "Watch for warning signs", "Emergency visit if condition worsens",
    "Follow medication schedule strictly", "Avoid self-medication",
  ],
  "Provisional diagnosis": [
    "Acute viral fever", "URTI", "Acute gastroenteritis", "UTI", "LRTI / Pneumonia",
    "Dengue fever", "Typhoid fever", "Viral hepatitis", "Peptic ulcer disease",
    "GERD", "Hypertension", "Type 2 DM", "Bronchial asthma", "COPD exacerbation",
    "Migraine", "Tension headache", "Allergic rhinitis", "Osteoarthritis",
    "Lumbar spondylosis", "Iron deficiency anemia",
  ],
  "Associated illness": [
    "Diabetes mellitus", "Hypertension", "Bronchial asthma", "COPD", "IHD",
    "Hypothyroidism", "CKD", "Liver disease", "Epilepsy", "Rheumatoid arthritis",
    "Obesity", "Depression", "Anxiety disorder", "Anemia", "None",
  ],
  "Final diagnosis": [
    "Acute viral upper respiratory infection", "Acute febrile illness", "AGE — viral",
    "Community-acquired pneumonia", "Dengue fever — NS1 positive", "Enteric fever",
    "Peptic ulcer disease", "GERD with esophagitis", "Uncontrolled T2DM",
    "Hypertensive urgency", "Acute exacerbation of asthma", "UTI — uncomplicated",
  ],
};

const drugDB = [
  { name: "Tab. Paracetamol 500mg", cat: "Analgesic", price: 1.5 },
  { name: "Cap. Amoxicillin 500mg", cat: "Antibiotic", price: 4.0 },
  { name: "Cap. Omeprazole 20mg", cat: "PPI", price: 3.5 },
  { name: "Tab. Metformin 500mg", cat: "Antidiabetic", price: 2.5 },
  { name: "Tab. Amlodipine 5mg", cat: "Antihypertensive", price: 3.0 },
  { name: "Tab. Cetirizine 10mg", cat: "Antihistamine", price: 2.0 },
  { name: "Tab. Azithromycin 500mg", cat: "Antibiotic", price: 12.0 },
  { name: "Tab. Montelukast 10mg", cat: "Leukotriene", price: 8.0 },
  { name: "Tab. Pantoprazole 40mg", cat: "PPI", price: 4.0 },
  { name: "Tab. Losartan 50mg", cat: "ARB", price: 5.0 },
  { name: "Cap. Doxycycline 100mg", cat: "Antibiotic", price: 3.5 },
  { name: "Fluticasone nasal spray", cat: "Corticosteroid", price: 180.0 },
  { name: "Syp. Ambroxol 30mg/5ml", cat: "Mucolytic", price: 45.0 },
  { name: "Tab. Domperidone 10mg", cat: "Antiemetic", price: 2.0 },
  { name: "Tab. Diclofenac 50mg", cat: "NSAID", price: 2.5 },
  { name: "Tab. Levofloxacin 500mg", cat: "Antibiotic", price: 8.0 },
  { name: "Tab. Atorvastatin 10mg", cat: "Statin", price: 5.0 },
  { name: "Tab. Clopidogrel 75mg", cat: "Antiplatelet", price: 6.0 },
];

const templateRx = {
  "Fever + cold": [
    { drug: "Tab. Paracetamol 500mg", dose: "1+0+1", duration: "5 days", instruction: "After meal" },
    { drug: "Tab. Cetirizine 10mg", dose: "0+0+1", duration: "5 days", instruction: "At night" },
    { drug: "Cap. Amoxicillin 500mg", dose: "1+1+1", duration: "7 days", instruction: "After meal" },
  ],
  "Gastric": [
    { drug: "Cap. Omeprazole 20mg", dose: "1+0+1", duration: "14 days", instruction: "Before meal (30 min)" },
    { drug: "Tab. Domperidone 10mg", dose: "1+1+1", duration: "7 days", instruction: "Before meal" },
  ],
  "Hypertension": [
    { drug: "Tab. Amlodipine 5mg", dose: "1+0+0", duration: "30 days", instruction: "Morning" },
    { drug: "Tab. Losartan 50mg", dose: "0+0+1", duration: "30 days", instruction: "At night" },
  ],
  "Diabetes": [
    { drug: "Tab. Metformin 500mg", dose: "1+0+1", duration: "30 days", instruction: "After meal" },
  ],
};

const aiSuggest = {
  fever: ["Tab. Paracetamol 500mg", "Tab. Cetirizine 10mg"],
  cold: ["Tab. Cetirizine 10mg", "Cap. Amoxicillin 500mg", "Syp. Ambroxol 30mg/5ml"],
  gastric: ["Cap. Omeprazole 20mg", "Tab. Domperidone 10mg"],
  pain: ["Tab. Paracetamol 500mg", "Tab. Diclofenac 50mg"],
  infection: ["Cap. Amoxicillin 500mg", "Tab. Azithromycin 500mg", "Tab. Levofloxacin 500mg"],
  allergy: ["Tab. Cetirizine 10mg", "Tab. Montelukast 10mg"],
  cough: ["Syp. Ambroxol 30mg/5ml", "Tab. Montelukast 10mg"],
  hypertension: ["Tab. Amlodipine 5mg", "Tab. Losartan 50mg"],
  diabetes: ["Tab. Metformin 500mg"],
  vomiting: ["Tab. Domperidone 10mg"],
};

// ─── Expandable Field Component ───
function ExpandableField({ label, items, setItems, suggestions, allFields }) {
  const [open, setOpen] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [showSugs, setShowSugs] = useState(false);
  const inputRef = useRef(null);

  // Smart suggestions: filter based on what user is typing + context from other fields
  const getFilteredSuggestions = () => {
    let sugs = suggestions || [];
    // Also generate context-aware suggestions based on other field values
    const allText = Object.values(allFields || {}).flat().join(" ").toLowerCase();
    // Boost relevant suggestions
    let scored = sugs.map(s => {
      let score = 0;
      if (inputVal && s.toLowerCase().includes(inputVal.toLowerCase())) score += 10;
      // Context boost: if "fever" mentioned in complaints, boost fever-related suggestions
      if (allText.includes("fever") && (s.toLowerCase().includes("fever") || s.toLowerCase().includes("temp"))) score += 3;
      if (allText.includes("cough") && (s.toLowerCase().includes("cough") || s.toLowerCase().includes("lung") || s.toLowerCase().includes("sputum"))) score += 3;
      if (allText.includes("diabetes") && (s.toLowerCase().includes("diab") || s.toLowerCase().includes("sugar") || s.toLowerCase().includes("hba1c"))) score += 3;
      if (allText.includes("hypertension") && (s.toLowerCase().includes("hypertens") || s.toLowerCase().includes("bp"))) score += 3;
      if (allText.includes("gastric") && (s.toLowerCase().includes("gastric") || s.toLowerCase().includes("abdomen") || s.toLowerCase().includes("gerd"))) score += 3;
      if (!inputVal) score += 1; // show all when empty
      return { text: s, score };
    });
    if (inputVal) {
      scored = scored.filter(s => s.score > 0);
    }
    scored.sort((a, b) => b.score - a.score);
    // Don't suggest already-added items
    return scored.filter(s => !items.includes(s.text)).slice(0, 8);
  };

  const addItem = (text) => {
    if (text.trim() && !items.includes(text.trim())) {
      setItems([...items, text.trim()]);
    }
    setInputVal("");
    setShowSugs(true);
    inputRef.current?.focus();
  };

  const removeItem = (idx) => setItems(items.filter((_, i) => i !== idx));

  const handleOpen = () => {
    setOpen(true);
    setShowSugs(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const filteredSugs = getFilteredSuggestions();

  return (
    <div style={{ marginBottom: 2 }}>
      {/* Label row with + or items */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 6, minHeight: 28 }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: C.n[800], paddingTop: 4, minWidth: 0 }}>{label}</span>

        {!open && items.length === 0 && (
          <button onClick={handleOpen} style={{
            width: 22, height: 22, borderRadius: "50%", border: `1px solid ${C.n[300]}`,
            background: "transparent", color: C.pri[400], fontSize: 16, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1,
            marginTop: 2, flexShrink: 0, transition: "all 0.12s"
          }}
            onMouseEnter={e => { e.target.style.background = C.pri[50]; e.target.style.borderColor = C.pri[400]; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = C.n[300]; }}
          >+</button>
        )}

        {!open && items.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, flex: 1, alignItems: "center", paddingTop: 2 }}>
            {items.map((item, idx) => (
              <span key={idx} style={{
                fontSize: 11, color: C.n[800], background: C.n[100], padding: "2px 8px",
                borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 4, maxWidth: "100%"
              }}>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item}</span>
                <button onClick={(e) => { e.stopPropagation(); removeItem(idx); }} style={{
                  background: "none", border: "none", color: C.n[500], cursor: "pointer",
                  fontSize: 12, padding: 0, lineHeight: 1, flexShrink: 0
                }}>×</button>
              </span>
            ))}
            <button onClick={handleOpen} style={{
              width: 18, height: 18, borderRadius: "50%", border: `1px solid ${C.n[300]}`,
              background: "transparent", color: C.pri[400], fontSize: 13, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1, flexShrink: 0
            }}>+</button>
          </div>
        )}
      </div>

      {/* Expanded input panel */}
      {open && (
        <div style={{
          marginTop: 4, marginLeft: 0, padding: 10,
          background: C.n[0], border: `0.5px solid ${C.n[200]}`, borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
        }}>
          {/* Already added items */}
          {items.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8 }}>
              {items.map((item, idx) => (
                <span key={idx} style={{
                  fontSize: 11, color: C.pri[600], background: C.pri[50], padding: "3px 8px 3px 10px",
                  borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 6,
                  border: `0.5px solid ${C.pri[100]}`
                }}>
                  {item}
                  <button onClick={() => removeItem(idx)} style={{
                    background: "none", border: "none", color: C.pri[400], cursor: "pointer",
                    fontSize: 13, padding: 0, lineHeight: 1
                  }}>×</button>
                </span>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{ display: "flex", gap: 6 }}>
            <input ref={inputRef} value={inputVal}
              onChange={e => { setInputVal(e.target.value); setShowSugs(true); }}
              onFocus={() => setShowSugs(true)}
              onKeyDown={e => {
                if (e.key === "Enter" && inputVal.trim()) { addItem(inputVal); }
                if (e.key === "Escape") { setOpen(false); setShowSugs(false); }
              }}
              placeholder={`Type or pick ${label.toLowerCase()}...`}
              style={{
                flex: 1, padding: "6px 10px", borderRadius: 6, fontSize: 12,
                border: `0.5px solid ${C.n[200]}`, outline: "none", background: C.n[50],
                color: C.n[900]
              }} />
            <button onClick={() => { if (inputVal.trim()) addItem(inputVal); }}
              style={{
                padding: "6px 10px", borderRadius: 6, border: "none",
                background: C.pri[400], color: "#fff", fontSize: 11, fontWeight: 500,
                cursor: "pointer", whiteSpace: "nowrap"
              }}>Add</button>
            <button onClick={() => { setOpen(false); setShowSugs(false); }}
              style={{
                padding: "6px 10px", borderRadius: 6, border: `0.5px solid ${C.n[200]}`,
                background: C.n[0], color: C.n[600], fontSize: 11, cursor: "pointer"
              }}>Done</button>
          </div>

          {/* Suggestions */}
          {showSugs && filteredSugs.length > 0 && (
            <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 4 }}>
              {filteredSugs.map(s => (
                <button key={s.text} onClick={() => addItem(s.text)} style={{
                  padding: "3px 10px", borderRadius: 5, fontSize: 10, cursor: "pointer",
                  border: `0.5px solid ${C.n[200]}`, background: C.n[50], color: C.n[800],
                  transition: "all 0.1s", lineHeight: 1.4
                }}
                  onMouseEnter={e => { e.target.style.background = C.pri[50]; e.target.style.borderColor = C.pri[400]; e.target.style.color = C.pri[600]; }}
                  onMouseLeave={e => { e.target.style.background = C.n[50]; e.target.style.borderColor = C.n[200]; e.target.style.color = C.n[800]; }}
                >{s.text}</button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const Pill = ({ bg, fg, children }) => (
  <span style={{ fontSize: 10, padding: "2px 10px", borderRadius: 12, fontWeight: 500, background: bg, color: fg, whiteSpace: "nowrap" }}>{children}</span>
);

export default function MedCare() {
  const [page, setPage] = useState("login");
  const [activeTab, setActiveTab] = useState("prescription");
  const [view, setView] = useState("desktop");

  // Patient header
  const [ptName, setPtName] = useState("Fatima Khatun");
  const [ptAge, setPtAge] = useState("34");
  const [ptGender, setPtGender] = useState("Female");
  const [ptAddress, setPtAddress] = useState("Mirpur-10, Dhaka");
  const [ptWeight, setPtWeight] = useState("62");
  const [ptDate, setPtDate] = useState("2026-04-04");
  const [ptPhone, setPtPhone] = useState("+880 1712-345678");

  // Left column — each field is an array of items
  const [chiefComplaints, setChiefComplaints] = useState([]);
  const [history, setHistory] = useState([]);
  const [investigation, setInvestigation] = useState([]);
  const [onExamination, setOnExamination] = useState([]);
  const [note, setNote] = useState([]);
  const [provisionalDiagnosis, setProvisionalDiagnosis] = useState([]);
  const [associatedIllness, setAssociatedIllness] = useState([]);
  const [finalDiagnosis, setFinalDiagnosis] = useState([]);

  // Right column
  const [rxItems, setRxItems] = useState([]);
  const [advice, setAdvice] = useState([]);
  const [adviceTest, setAdviceTest] = useState([]);
  const [activeTemplate, setActiveTemplate] = useState(null);
  const [showDrugPicker, setShowDrugPicker] = useState(false);
  const [drugSearch, setDrugSearch] = useState("");
  const [symptomInput, setSymptomInput] = useState("");
  const [aiDrugs, setAiDrugs] = useState([]);
  const [savedMsg, setSavedMsg] = useState("");
  const [followUp, setFollowUp] = useState("5 days");

  const handleLogin = () => setPage("app");

  const addDrug = (name) => {
    if (!rxItems.find(r => r.drug === name)) {
      setRxItems([...rxItems, { drug: name, dose: "1+0+1", duration: "5 days", instruction: "After meal" }]);
    }
    setShowDrugPicker(false);
    setDrugSearch("");
  };
  const removeDrug = (idx) => setRxItems(rxItems.filter((_, i) => i !== idx));
  const updateRx = (idx, f, v) => { const c = [...rxItems]; c[idx] = { ...c[idx], [f]: v }; setRxItems(c); };
  const loadTemplate = (name) => { setActiveTemplate(name); if (templateRx[name]) setRxItems([...templateRx[name]]); };
  const handleAi = () => {
    const words = symptomInput.toLowerCase().split(/[\s,]+/);
    const sugs = [];
    words.forEach(w => { if (aiSuggest[w]) sugs.push(...aiSuggest[w]); });
    setAiDrugs([...new Set(sugs)]);
  };
  const savePrescription = () => { setSavedMsg("Prescription saved!"); setTimeout(() => setSavedMsg(""), 2500); };
  const filteredDrugs = drugDB.filter(d => d.name.toLowerCase().includes(drugSearch.toLowerCase()) || d.cat.toLowerCase().includes(drugSearch.toLowerCase()));

  // ─── COST CALCULATION ───
  const calcMonthlyCost = () => {
    let total = 0;
    rxItems.forEach(item => {
      const drug = drugDB.find(d => d.name === item.drug);
      if (!drug) return;
      // Parse dose: "1+0+1" → 2 per day, "1+1+1" → 3 per day
      const doseParts = item.dose.split("+").map(Number).filter(n => !isNaN(n));
      const perDay = doseParts.reduce((a, b) => a + b, 0) || 1;
      // Parse duration
      const durMatch = item.duration.match(/(\d+)/);
      let days = durMatch ? parseInt(durMatch[1]) : 30;
      if (item.duration === "Continue") days = 30;
      // For syrups (price is per bottle), count differently
      if (item.dose.includes("ml")) {
        const mlPerDose = parseFloat(item.dose) || 10;
        const totalMl = mlPerDose * perDay * days;
        const bottles = Math.ceil(totalMl / 100); // 100ml per bottle
        total += drug.price * bottles;
      } else {
        total += drug.price * perDay * days;
      }
    });
    return total;
  };

  const monthlyCost = calcMonthlyCost();

  const font = "'DM Sans', 'Outfit', system-ui, sans-serif";
  const inputSm = { width: "100%", padding: "6px 10px", borderRadius: 6, border: `0.5px solid ${C.n[200]}`, fontSize: 12, outline: "none", boxSizing: "border-box", background: C.n[0], color: C.n[900] };
  const fieldLabel = { fontSize: 10, fontWeight: 600, color: C.n[600], textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4, display: "block" };

  const tabs = [
    { id: "prescription", label: "Prescription", icon: "℞" },
    { id: "opd", label: "OPD", icon: "▤" },
    { id: "ipd", label: "IPD", icon: "▥" },
    { id: "patients", label: "Patients", icon: "◉" },
    { id: "chat", label: "Chat", icon: "◈" },
    { id: "settings", label: "Settings", icon: "⚙" },
  ];
  const mobileTabs = [
    { id: "prescription", label: "Rx", icon: "℞" },
    { id: "opd", label: "OPD", icon: "▤" },
    { id: "ipd", label: "IPD", icon: "▥" },
    { id: "chat", label: "Chat", icon: "◈" },
    { id: "settings", label: "More", icon: "⋯" },
  ];

  // All field values for context-aware suggestions
  const allFieldValues = {
    chiefComplaints, history, investigation, onExamination, note,
    provisionalDiagnosis, associatedIllness, finalDiagnosis
  };

  // ─── LOGIN ───
  if (page === "login") {
    return (
      <div style={{ fontFamily: font, minHeight: 480, display: "flex", alignItems: "center", justifyContent: "center", background: C.n[50], borderRadius: 16, padding: 40 }}>
        <div style={{ width: 360, textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 28 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16, fontWeight: 600 }}>M+</div>
            <span style={{ fontSize: 24, fontWeight: 500, color: C.n[900], letterSpacing: "-0.02em" }}>MedCare</span>
          </div>
          <p style={{ fontSize: 13, color: C.n[600], marginBottom: 24 }}>Patient management & prescription system</p>
          <div style={{ background: C.n[0], border: `0.5px solid ${C.n[200]}`, borderRadius: 12, padding: 28, textAlign: "left" }}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: C.n[600], display: "block", marginBottom: 5 }}>Mobile number or email</label>
              <input defaultValue="+880 1712-345678" style={{ ...inputSm, padding: "10px 14px", fontSize: 13 }} />
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 12, color: C.n[600], display: "block", marginBottom: 5 }}>Password</label>
              <input type="password" defaultValue="password123" style={{ ...inputSm, padding: "10px 14px", fontSize: 13 }} />
            </div>
            <button onClick={handleLogin} style={{ width: "100%", padding: "11px 20px", borderRadius: 8, border: "none", background: C.pri[400], color: "#fff", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>Sign in as Doctor</button>
            <div style={{ textAlign: "center", fontSize: 11, color: C.n[600], marginTop: 14 }}>Patient? <span style={{ color: C.pri[400], cursor: "pointer" }}>Sign in here</span></div>
          </div>
        </div>
      </div>
    );
  }

  // ─── PATIENT HEADER ───
  const PatientHeader = ({ mobile }) => (
    <div style={{ background: C.n[0], border: `0.5px solid ${C.n[200]}`, borderRadius: 10, padding: mobile ? 10 : 14, marginBottom: mobile ? 10 : 14 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: mobile ? 6 : 10 }}>
        <div style={{ flex: mobile ? "1 1 45%" : "1 1 180px" }}>
          <label style={fieldLabel}>Patient name</label>
          <input value={ptName} onChange={e => setPtName(e.target.value)} style={inputSm} />
        </div>
        <div style={{ flex: "0 0 55px" }}>
          <label style={fieldLabel}>Age</label>
          <input value={ptAge} onChange={e => setPtAge(e.target.value)} style={inputSm} />
        </div>
        <div style={{ flex: "0 0 78px" }}>
          <label style={fieldLabel}>Gender</label>
          <select value={ptGender} onChange={e => setPtGender(e.target.value)} style={{ ...inputSm, padding: "6px 4px" }}>
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
        </div>
        <div style={{ flex: mobile ? "1 1 100%" : "1 1 160px" }}>
          <label style={fieldLabel}>Address</label>
          <input value={ptAddress} onChange={e => setPtAddress(e.target.value)} style={inputSm} />
        </div>
        <div style={{ flex: "0 0 60px" }}>
          <label style={fieldLabel}>Weight</label>
          <input value={ptWeight} onChange={e => setPtWeight(e.target.value)} placeholder="kg" style={inputSm} />
        </div>
        <div style={{ flex: "0 0 120px" }}>
          <label style={fieldLabel}>Date</label>
          <input type="date" value={ptDate} onChange={e => setPtDate(e.target.value)} style={inputSm} />
        </div>
        {!mobile && <div style={{ flex: "0 0 140px" }}>
          <label style={fieldLabel}>Mobile</label>
          <input value={ptPhone} onChange={e => setPtPhone(e.target.value)} style={inputSm} />
        </div>}
        <div style={{ flex: mobile ? "1 1 45%" : "0 0 150px" }}>
          <label style={fieldLabel}>Total monthly cost</label>
          <div style={{
            padding: "6px 10px", borderRadius: 6, fontSize: 14, fontWeight: 600,
            background: monthlyCost > 0 ? C.pri[50] : C.n[100],
            border: `0.5px solid ${monthlyCost > 0 ? C.pri[100] : C.n[200]}`,
            color: monthlyCost > 0 ? C.pri[600] : C.n[500],
            display: "flex", alignItems: "center", gap: 4, minHeight: 30
          }}>
            <span style={{ fontSize: 11, fontWeight: 400 }}>৳</span>
            {monthlyCost > 0 ? monthlyCost.toFixed(1) : "0.0"}
          </div>
        </div>
        <div style={{ flex: mobile ? "1 1 45%" : "0 0 auto", display: "flex", alignItems: "flex-end", gap: 6, paddingBottom: 1 }}>
          <button onClick={() => setActiveTab("pt-settings")} style={{
            padding: "7px 14px", borderRadius: 6, fontSize: 11, fontWeight: 500, cursor: "pointer",
            border: `0.5px solid ${activeTab === "pt-settings" ? C.info[400] : C.n[200]}`,
            background: activeTab === "pt-settings" ? C.info[50] : C.n[0],
            color: activeTab === "pt-settings" ? C.info[800] : C.n[600],
            display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap", fontFamily: font
          }}>
            <span style={{ fontSize: 13 }}>⊕</span> Patient Settings
          </button>
          <button onClick={() => setActiveTab("idsp")} style={{
            padding: "7px 14px", borderRadius: 6, fontSize: 11, fontWeight: 500, cursor: "pointer",
            border: `0.5px solid ${activeTab === "idsp" ? C.warn[400] : C.n[200]}`,
            background: activeTab === "idsp" ? C.warn[50] : C.n[0],
            color: activeTab === "idsp" ? C.warn[800] : C.n[600],
            display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap", fontFamily: font
          }}>
            <span style={{ fontSize: 13 }}>◎</span> Personalised Health Monitoring
          </button>
        </div>
      </div>
    </div>
  );

  // ─── LEFT COLUMN ───
  const leftFields = [
    { label: "Chief complaints", items: chiefComplaints, set: setChiefComplaints },
    { label: "History", items: history, set: setHistory },
    { label: "Investigation report findings", items: investigation, set: setInvestigation, sugKey: "Investigation report findings" },
    { label: "On examination", items: onExamination, set: setOnExamination },
    { label: "Note", items: note, set: setNote },
    { label: "Provisional diagnosis", items: provisionalDiagnosis, set: setProvisionalDiagnosis },
    { label: "Associated illness", items: associatedIllness, set: setAssociatedIllness },
    { label: "Final diagnosis", items: finalDiagnosis, set: setFinalDiagnosis },
  ];

  const LeftColumn = () => (
    <div>
      {leftFields.map(f => (
        <ExpandableField
          key={f.label}
          label={f.label}
          items={f.items}
          setItems={f.set}
          suggestions={suggestionDB[f.sugKey || f.label] || []}
          allFields={allFieldValues}
        />
      ))}
    </div>
  );

  // ─── RIGHT COLUMN ───
  const RightColumn = ({ mobile }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: mobile ? 8 : 10 }}>
      {/* Templates */}
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {Object.keys(templateRx).map(t => (
          <button key={t} onClick={() => loadTemplate(t)} style={{
            padding: "4px 12px", borderRadius: 6, fontSize: 10, cursor: "pointer",
            border: `0.5px solid ${activeTemplate === t ? C.pri[400] : C.n[200]}`,
            background: activeTemplate === t ? C.pri[50] : C.n[0],
            color: activeTemplate === t ? C.pri[600] : C.n[600],
          }}>{t}</button>
        ))}
      </div>

      {/* ℞ */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 22, fontWeight: 500, color: C.pri[400], fontStyle: "italic" }}>℞</div>
        <button onClick={() => setShowDrugPicker(true)} style={{ padding: "4px 12px", borderRadius: 6, border: `1px dashed ${C.n[300]}`, background: "transparent", color: C.pri[400], fontSize: 10, fontWeight: 500, cursor: "pointer" }}>+ Add drug</button>
      </div>

      {/* Drug list */}
      <div style={{ background: C.n[0], border: `0.5px solid ${C.n[200]}`, borderRadius: 8 }}>
        {rxItems.length === 0 && <div style={{ textAlign: "center", padding: "24px 16px", color: C.n[500], fontSize: 11 }}>No drugs added yet</div>}
        {rxItems.map((item, idx) => (
          <div key={idx} style={{ padding: mobile ? "8px 10px" : "10px 14px", borderBottom: idx < rxItems.length - 1 ? `0.5px solid ${C.n[200]}` : "none" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 500 }}>{idx + 1}. {item.drug}</span>
              <button onClick={() => removeDrug(idx)} style={{ background: "none", border: "none", color: C.danger[400], cursor: "pointer", fontSize: 14, padding: 0, lineHeight: 1 }}>×</button>
            </div>
            <div style={{ display: "flex", gap: mobile ? 4 : 8, flexWrap: "wrap" }}>
              {[
                { f: "dose", opts: ["1+0+0", "0+0+1", "1+0+1", "1+1+1", "1+1+1+1", "½+0+½", "5ml", "10ml", "As needed"] },
                { f: "duration", opts: ["3 days", "5 days", "7 days", "10 days", "14 days", "21 days", "30 days", "Continue"] },
                { f: "instruction", opts: ["Before meal", "After meal", "Before meal (30 min)", "Empty stomach", "Morning", "At night", "SOS"] },
              ].map(({ f, opts }) => (
                <select key={f} value={item[f]} onChange={e => updateRx(idx, f, e.target.value)}
                  style={{ ...inputSm, fontSize: 10, padding: "3px 4px", flex: "1 1 70px", minWidth: 0 }}>
                  {opts.map(o => <option key={o}>{o}</option>)}
                </select>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Advice + Advised tests */}
      <ExpandableField label="Advice" items={advice} setItems={setAdvice}
        suggestions={["Rest for 3 days", "Drink plenty of fluids", "Avoid cold water", "Avoid oily/spicy food", "Light diet", "Regular exercise", "Monitor blood sugar", "Follow medication schedule", "Avoid self-medication", "Emergency visit if worsens", "Elevate affected limb", "Apply warm compress"]}
        allFields={allFieldValues} />

      <ExpandableField label="Advised tests / investigation" items={adviceTest} setItems={setAdviceTest}
        suggestions={["CBC", "CRP", "ESR", "RBS", "FBS", "HbA1c", "Lipid profile", "LFT", "RFT", "Urine R/E", "Chest X-ray PA", "ECG", "USG abdomen", "Blood culture", "Thyroid profile", "Serum electrolytes", "Dengue NS1", "Widal test", "Sputum AFB", "CT scan", "MRI", "ECHO", "Stool R/E", "D-dimer", "Troponin I", "PT/INR", "APTT"]}
        allFields={allFieldValues} />

      {/* Follow-up */}
      <div>
        <span style={{ fontSize: 12, fontWeight: 500, color: C.n[800] }}>Follow-up</span>
        <div style={{ display: "flex", gap: 5, marginTop: 4 }}>
          {["3 days", "5 days", "7 days", "14 days", "1 month", "As needed"].map(f => (
            <button key={f} onClick={() => setFollowUp(f)} style={{
              padding: "4px 10px", borderRadius: 6, fontSize: 10, cursor: "pointer",
              border: `0.5px solid ${followUp === f ? C.pri[400] : C.n[200]}`,
              background: followUp === f ? C.pri[50] : C.n[0],
              color: followUp === f ? C.pri[600] : C.n[600],
            }}>{f}</button>
          ))}
        </div>
      </div>
    </div>
  );

  // ─── DRUG PICKER ───
  const DrugPicker = ({ mobile }) => showDrugPicker && (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.2)", display: "flex", alignItems: mobile ? "flex-end" : "center", justifyContent: "center", zIndex: 100, borderRadius: 12 }} onClick={() => setShowDrugPicker(false)}>
      <div onClick={e => e.stopPropagation()} style={{ width: mobile ? "100%" : 440, maxHeight: mobile ? "70%" : 440, background: C.n[0], borderRadius: mobile ? "16px 16px 0 0" : 12, border: `0.5px solid ${C.n[200]}`, padding: 16, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500 }}>Add drug</span>
          <button onClick={() => setShowDrugPicker(false)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: C.n[600] }}>×</button>
        </div>
        <input autoFocus value={drugSearch} onChange={e => setDrugSearch(e.target.value)} placeholder="Search drug name or category..." style={{ ...inputSm, marginBottom: 10 }} />
        <div style={{ flex: 1, overflowY: "auto" }}>
          {filteredDrugs.map(d => {
            const added = rxItems.find(r => r.drug === d.name);
            return (
              <div key={d.name} onClick={() => !added && addDrug(d.name)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 6px", cursor: added ? "default" : "pointer", borderBottom: `0.5px solid ${C.n[100]}` }}>
                <div><div style={{ fontSize: 12, fontWeight: 500 }}>{d.name}</div><div style={{ fontSize: 10, color: C.n[600] }}>{d.cat}</div></div>
                {added ? <Pill bg={C.pri[50]} fg={C.pri[600]}>Added</Pill> : <span style={{ fontSize: 18, color: C.pri[400] }}>+</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const Placeholder = ({ icon, title, desc }) => (
    <div style={{ textAlign: "center", padding: 60, color: C.n[500] }}>
      <div style={{ fontSize: 32, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 16, fontWeight: 500, color: C.n[800] }}>{title}</div>
      <div style={{ fontSize: 12, marginTop: 4 }}>{desc}</div>
    </div>
  );

  const renderPage = () => {
    switch (activeTab) {
      case "opd": return <Placeholder icon="▤" title="OPD Queue" desc="Token system, walk-in management" />;
      case "ipd": return <Placeholder icon="▥" title="IPD Ward" desc="Bed management, daily rounds" />;
      case "patients": return <Placeholder icon="◉" title="Patient Records" desc="Search by mobile number" />;
      case "chat": return <Placeholder icon="◈" title="Live Chat" desc="Encrypted doctor-patient messaging" />;
      case "pt-settings": return (
        <div>
          <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>Patient settings</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { title: "Data access permissions", desc: "Control which data this patient can view — prescriptions, reports, lab results", icon: "⊕" },
              { title: "Family member access", desc: "Manage which family members can access this patient's records", icon: "◉" },
              { title: "Medicine reminders", desc: "Configure alarm/reminder schedule for prescribed medicines", icon: "⏰" },
              { title: "Pharmacy preference", desc: "Set preferred pharmacy for prescription fulfillment", icon: "💊" },
              { title: "Chat permissions", desc: "Enable/disable live chat access with this patient", icon: "◈" },
              { title: "Export permissions", desc: "Allow/restrict patient from exporting their own data", icon: "↓" },
              { title: "Notification preferences", desc: "Email, SMS, in-app notification settings for this patient", icon: "🔔" },
            ].map(s => (
              <div key={s.title} style={{ background: C.n[0], border: `0.5px solid ${C.n[200]}`, borderRadius: 10, padding: "12px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: C.info[50], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{s.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{s.title}</div>
                  <div style={{ fontSize: 11, color: C.n[600] }}>{s.desc}</div>
                </div>
                <span style={{ color: C.n[500], fontSize: 14 }}>→</span>
              </div>
            ))}
          </div>
        </div>
      );
      case "idsp": return (
        <div>
          <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 6 }}>Personalised health monitoring</div>
          <div style={{ fontSize: 12, color: C.n[600], marginBottom: 16 }}>Track disease patterns, health trends, and plan personalised care</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 20 }}>
            <div style={{ background: C.danger[50], borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 10, color: C.danger[800] }}>Active alerts</div>
              <div style={{ fontSize: 22, fontWeight: 500, color: C.danger[800] }}>3</div>
              <div style={{ fontSize: 10, color: C.danger[800], marginTop: 2 }}>Dengue, Typhoid, Viral fever</div>
            </div>
            <div style={{ background: C.warn[50], borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 10, color: C.warn[800] }}>This week cases</div>
              <div style={{ fontSize: 22, fontWeight: 500, color: C.warn[800] }}>47</div>
              <div style={{ fontSize: 10, color: C.warn[800], marginTop: 2 }}>↑ 12% from last week</div>
            </div>
            <div style={{ background: C.pri[50], borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 10, color: C.pri[600] }}>Reports submitted</div>
              <div style={{ fontSize: 22, fontWeight: 500, color: C.pri[600] }}>12</div>
              <div style={{ fontSize: 10, color: C.pri[600], marginTop: 2 }}>All up to date</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { title: "Disease trend analysis", desc: "View disease patterns over time — weekly, monthly, seasonal trends", icon: "📊", color: C.info },
              { title: "IDSP Form P/L/S reporting", desc: "Generate and submit IDSP presumptive (P), lab-confirmed (L), and syndromic (S) forms", icon: "📋", color: C.warn },
              { title: "Outbreak detection", desc: "Automated alerts when case counts exceed threshold for any disease", icon: "⚠️", color: C.danger },
              { title: "Area-wise mapping", desc: "Geographic heatmap of disease cases by patient address/area", icon: "🗺️", color: C.pri },
              { title: "Vaccination tracking", desc: "Track immunization coverage and pending vaccinations", icon: "💉", color: C.info },
              { title: "Export IDSP data", desc: "Export surveillance reports for district/state health authorities", icon: "↓", color: C.pri },
            ].map(s => (
              <div key={s.title} style={{ background: C.n[0], border: `0.5px solid ${C.n[200]}`, borderRadius: 10, padding: "12px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: s.color[50], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{s.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{s.title}</div>
                  <div style={{ fontSize: 11, color: C.n[600] }}>{s.desc}</div>
                </div>
                <span style={{ color: C.n[500], fontSize: 14 }}>→</span>
              </div>
            ))}
          </div>
        </div>
      );
      case "settings": return <Placeholder icon="⚙" title="Settings" desc="RBAC, assistants, templates, export" />;
      default: return null;
    }
  };

  // ─── RENDER ───
  return (
    <div style={{ fontFamily: font, color: C.n[900] }}>
      {/* Toggle */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 20, height: 20, borderRadius: 4, background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 8, fontWeight: 600 }}>M+</div>
          <span style={{ fontSize: 12, fontWeight: 500 }}>MedCare</span>
        </div>
        <div style={{ display: "flex", gap: 2, background: C.n[100], borderRadius: 6, padding: 2, marginLeft: 6 }}>
          {["desktop", "mobile"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{ padding: "3px 10px", borderRadius: 4, border: "none", cursor: "pointer", fontSize: 10, fontWeight: 500,
              background: view === v ? "#fff" : "transparent", color: view === v ? C.n[900] : C.n[600],
              boxShadow: view === v ? "0 1px 2px rgba(0,0,0,0.06)" : "none" }}>{v === "desktop" ? "Desktop" : "Mobile"}</button>
          ))}
        </div>
      </div>

      {/* ══════ DESKTOP ══════ */}
      {view === "desktop" && (
        <div style={{ border: `0.5px solid ${C.n[200]}`, borderRadius: 12, overflow: "hidden", background: C.n[50], position: "relative" }}>
          {/* Nav */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px", height: 48, background: C.n[0], borderBottom: `0.5px solid ${C.n[200]}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 26, height: 26, borderRadius: 6, background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 600 }}>M+</div>
              <span style={{ fontSize: 14, fontWeight: 500, marginRight: 20 }}>MedCare</span>
              <div style={{ display: "flex", gap: 1 }}>
                {tabs.map(t => (
                  <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
                    padding: "5px 14px", borderRadius: 7, border: "none", cursor: "pointer", fontSize: 12,
                    background: activeTab === t.id ? C.pri[50] : "transparent",
                    color: activeTab === t.id ? C.pri[600] : C.n[600],
                    fontWeight: activeTab === t.id ? 500 : 400,
                    display: "flex", alignItems: "center", gap: 4
                  }}><span style={{ fontSize: 12 }}>{t.icon}</span>{t.label}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input placeholder="Search by mobile..." style={{ padding: "5px 10px", borderRadius: 6, border: `0.5px solid ${C.n[200]}`, fontSize: 11, width: 170, outline: "none", background: C.n[0], color: C.n[900] }} />
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 500 }}>DR</div>
            </div>
          </div>

          <div style={{ padding: 18 }}>
            {(activeTab === "prescription" || activeTab === "pt-settings" || activeTab === "idsp") ? (
              <>
                <PatientHeader />
                {activeTab === "prescription" && (
                  <>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 0.5px 1.2fr", gap: 0 }}>
                      <div style={{ paddingRight: 18 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 10, paddingBottom: 6, borderBottom: `1px solid ${C.n[200]}`, color: C.n[800] }}>Clinical assessment</div>
                        <LeftColumn />
                      </div>
                      <div style={{ background: C.n[200] }} />
                      <div style={{ paddingLeft: 18 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 10, paddingBottom: 6, borderBottom: `1px solid ${C.pri[400]}`, color: C.pri[600] }}>Prescription</div>
                        <RightColumn />
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, marginTop: 18, paddingTop: 14, borderTop: `0.5px solid ${C.n[200]}` }}>
                      <button onClick={savePrescription} style={{ flex: 1, padding: "11px 20px", borderRadius: 8, border: "none", background: C.pri[400], color: "#fff", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Save & print prescription</button>
                      <button style={{ padding: "11px 20px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, background: C.n[0], color: C.n[600], fontSize: 12, cursor: "pointer" }}>Save as template</button>
                      <button style={{ padding: "11px 20px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, background: C.n[0], color: C.n[600], fontSize: 12, cursor: "pointer" }}>Preview PDF</button>
                    </div>
                    {savedMsg && <div style={{ textAlign: "center", fontSize: 12, color: C.pri[400], fontWeight: 500, marginTop: 8 }}>{savedMsg}</div>}
                  </>
                )}
                {(activeTab === "pt-settings" || activeTab === "idsp") && renderPage()}
              </>
            ) : renderPage()}
          </div>
          <DrugPicker />
        </div>
      )}

      {/* ══════ MOBILE ══════ */}
      {view === "mobile" && (
        <div style={{ width: 375, margin: "0 auto", border: `0.5px solid ${C.n[200]}`, borderRadius: 32, padding: 10, background: C.n[100] }}>
          <div style={{ borderRadius: 24, overflow: "hidden", background: C.n[50], height: 760, display: "flex", flexDirection: "column", position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 18px", fontSize: 10, color: C.n[600] }}>
              <span style={{ fontWeight: 500 }}>5:04 PM</span>
              <div style={{ display: "flex", gap: 4, alignItems: "center" }}><div style={{ width: 5, height: 5, borderRadius: "50%", background: C.pri[400] }} /><span>Synced</span></div>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 14px 8px", background: C.n[0], borderBottom: `0.5px solid ${C.n[200]}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 22, height: 22, borderRadius: 5, background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 8, fontWeight: 600 }}>M+</div>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{
                  activeTab === "pt-settings" ? "Patient Settings" :
                  activeTab === "idsp" ? "Health Monitoring" :
                  tabs.find(t => t.id === activeTab)?.label
                }</span>
              </div>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 500 }}>DR</div>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: 12 }}>
              {(activeTab === "prescription" || activeTab === "pt-settings" || activeTab === "idsp") ? (
                <>
                  <PatientHeader mobile />
                  {activeTab === "prescription" && (
                    <>
                      <div style={{ marginBottom: 10 }}>
                        <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8, paddingBottom: 4, borderBottom: `1px solid ${C.n[200]}`, color: C.n[800] }}>Clinical assessment</div>
                        <LeftColumn />
                      </div>
                      <div style={{ marginBottom: 10 }}>
                        <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8, paddingBottom: 4, borderBottom: `1px solid ${C.pri[400]}`, color: C.pri[600] }}>Prescription</div>
                        <RightColumn mobile />
                      </div>
                      <button onClick={savePrescription} style={{ width: "100%", padding: "11px 20px", borderRadius: 8, border: "none", background: C.pri[400], color: "#fff", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Save & print</button>
                      {savedMsg && <div style={{ textAlign: "center", fontSize: 12, color: C.pri[400], fontWeight: 500, marginTop: 6 }}>{savedMsg}</div>}
                    </>
                  )}
                  {(activeTab === "pt-settings" || activeTab === "idsp") && renderPage()}
                </>
              ) : renderPage()}
            </div>
            <div style={{ display: "flex", justifyContent: "space-around", padding: "6px 0 14px", background: C.n[0], borderTop: `0.5px solid ${C.n[200]}` }}>
              {mobileTabs.map(t => (
                <div key={t.id} onClick={() => setActiveTab(t.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer", color: activeTab === t.id ? C.pri[400] : C.n[500] }}>
                  <div style={{ width: 22, height: 22, borderRadius: 5, background: activeTab === t.id ? C.pri[400] : C.n[200], color: activeTab === t.id ? "#fff" : C.n[600], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>{t.icon}</div>
                  <span style={{ fontSize: 9, fontWeight: activeTab === t.id ? 500 : 400 }}>{t.label}</span>
                </div>
              ))}
            </div>
            <DrugPicker mobile />
          </div>
        </div>
      )}
    </div>
  );
}
