import { useState, useEffect } from "react";

const C = {
  pri: { 50: "#E1F5EE", 100: "#9FE1CB", 400: "#1D9E75", 600: "#0F6E56", 800: "#085041" },
  warn: { 50: "#FAEEDA", 400: "#EF9F27", 800: "#854F0B" },
  danger: { 50: "#FCEBEB", 400: "#E24B4A", 800: "#A32D2D" },
  info: { 50: "#E6F1FB", 400: "#378ADD", 800: "#185FA5" },
  n: { 0: "#FFF", 50: "#F7F7F5", 100: "#F0F0EE", 200: "#E5E5E3", 300: "#D4D4D2", 500: "#999", 600: "#6B6B6B", 800: "#333", 900: "#1A1A1A" },
};

const patients = [
  { id: 1, name: "Fatima Khatun", phone: "+880 1712-345678", age: 34, gender: "F", init: "FK", color: "pri", type: "Follow-up", token: "T-07", vitals: { bp: "120/80", temp: "99.2°F", pulse: "78", weight: "62kg" }, history: ["Seasonal flu — 2 weeks ago", "Gastric — 1 month ago"], allergies: ["Penicillin"] },
  { id: 2, name: "Akhtar Rahman", phone: "+880 1945-678901", age: 52, gender: "M", init: "AR", color: "warn", type: "New", token: "T-08", vitals: { bp: "140/90", temp: "98.6°F", pulse: "82", weight: "78kg" }, history: ["Hypertension — ongoing", "Diabetes Type 2"], allergies: [] },
  { id: 3, name: "Sadia Begum", phone: "+880 1678-234567", age: 28, gender: "F", init: "SB", color: "danger", type: "Urgent", token: "T-09", vitals: { bp: "110/70", temp: "102.4°F", pulse: "96", weight: "55kg" }, history: ["No prior visits"], allergies: ["Sulfa drugs"] },
  { id: 4, name: "Monir Hossain", phone: "+880 1834-567890", age: 45, gender: "M", init: "MH", color: "info", type: "New", token: "T-10", vitals: { bp: "130/85", temp: "98.8°F", pulse: "74", weight: "70kg" }, history: ["Back pain — chronic"], allergies: [] },
];

const drugDB = [
  { name: "Paracetamol 500mg", category: "Analgesic", doseForms: ["Tablet", "Syrup"], common: true },
  { name: "Amoxicillin 500mg", category: "Antibiotic", doseForms: ["Capsule"], common: true },
  { name: "Omeprazole 20mg", category: "PPI", doseForms: ["Capsule"], common: true },
  { name: "Metformin 500mg", category: "Antidiabetic", doseForms: ["Tablet"], common: true },
  { name: "Amlodipine 5mg", category: "Antihypertensive", doseForms: ["Tablet"], common: true },
  { name: "Cetirizine 10mg", category: "Antihistamine", doseForms: ["Tablet", "Syrup"], common: true },
  { name: "Azithromycin 500mg", category: "Antibiotic", doseForms: ["Tablet"], common: true },
  { name: "Montelukast 10mg", category: "Leukotriene", doseForms: ["Tablet"], common: false },
  { name: "Pantoprazole 40mg", category: "PPI", doseForms: ["Tablet"], common: true },
  { name: "Losartan 50mg", category: "ARB", doseForms: ["Tablet"], common: false },
  { name: "Doxycycline 100mg", category: "Antibiotic", doseForms: ["Capsule"], common: false },
  { name: "Fluticasone nasal spray", category: "Corticosteroid", doseForms: ["Spray"], common: false },
];

const templates = {
  "Fever + cold": [
    { drug: "Paracetamol 500mg", dose: "1 tablet", freq: "3 times/day", duration: "5 days", meal: "After meal" },
    { drug: "Cetirizine 10mg", dose: "1 tablet", freq: "1 time/day", duration: "5 days", meal: "At night" },
    { drug: "Amoxicillin 500mg", dose: "1 capsule", freq: "3 times/day", duration: "7 days", meal: "After meal" },
  ],
  "Gastric": [
    { drug: "Omeprazole 20mg", dose: "1 capsule", freq: "2 times/day", duration: "14 days", meal: "Before meal" },
    { drug: "Antacid suspension", dose: "10ml", freq: "3 times/day", duration: "7 days", meal: "After meal" },
  ],
  "Diabetes routine": [
    { drug: "Metformin 500mg", dose: "1 tablet", freq: "2 times/day", duration: "30 days", meal: "After meal" },
  ],
  "Hypertension": [
    { drug: "Amlodipine 5mg", dose: "1 tablet", freq: "1 time/day", duration: "30 days", meal: "Morning" },
    { drug: "Losartan 50mg", dose: "1 tablet", freq: "1 time/day", duration: "30 days", meal: "Morning" },
  ],
};

const aiSuggestions = {
  "fever": ["Paracetamol 500mg", "Cetirizine 10mg"],
  "cold": ["Cetirizine 10mg", "Amoxicillin 500mg", "Montelukast 10mg"],
  "gastric": ["Omeprazole 20mg", "Pantoprazole 40mg"],
  "diabetes": ["Metformin 500mg"],
  "hypertension": ["Amlodipine 5mg", "Losartan 50mg"],
  "infection": ["Azithromycin 500mg", "Amoxicillin 500mg", "Doxycycline 100mg"],
  "pain": ["Paracetamol 500mg"],
  "allergy": ["Cetirizine 10mg", "Fluticasone nasal spray", "Montelukast 10mg"],
};

const ipdData = [
  { bed: "B-3", name: "Rashida Sultana", diagnosis: "Pneumonia", status: "Stable", admitted: "Apr 2", color: "pri" },
  { bed: "B-5", name: "Kamal Uddin", diagnosis: "Chest pain", status: "Observation", admitted: "Apr 4", color: "warn" },
  { bed: "B-7", name: "Nusrat Jahan", diagnosis: "Dengue", status: "Critical", admitted: "Apr 1", color: "danger" },
  { bed: "B-9", name: "Hasan Ali", diagnosis: "Post-op", status: "Discharge", admitted: "Mar 30", color: "info" },
];

const colorOf = (c) => ({ pri: { bg: C.pri[50], fg: C.pri[600] }, warn: { bg: C.warn[50], fg: C.warn[800] }, danger: { bg: C.danger[50], fg: C.danger[800] }, info: { bg: C.info[50], fg: C.info[800] } }[c]);

const Pill = ({ bg, fg, children, style }) => (
  <span style={{ fontSize: 10, padding: "2px 10px", borderRadius: 12, fontWeight: 500, background: bg, color: fg, whiteSpace: "nowrap", ...style }}>{children}</span>
);

const Card = ({ children, style }) => (
  <div style={{ background: C.n[0], border: `0.5px solid ${C.n[200]}`, borderRadius: 12, ...style }}>{children}</div>
);

const Btn = ({ children, primary, small, style, ...rest }) => (
  <button {...rest} style={{
    padding: small ? "6px 14px" : "10px 20px", borderRadius: 8, border: primary ? "none" : `0.5px solid ${C.n[200]}`, cursor: "pointer",
    background: primary ? C.pri[400] : C.n[0], color: primary ? "#fff" : C.n[600],
    fontSize: small ? 11 : 13, fontWeight: 500, transition: "all 0.12s", ...style
  }}>{children}</btn>
);

// ─── Main App ───
export default function MedCare() {
  const [page, setPage] = useState("login");
  const [activeTab, setActiveTab] = useState("prescription");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [rxItems, setRxItems] = useState([]);
  const [drugSearch, setDrugSearch] = useState("");
  const [symptomInput, setSymptomInput] = useState("");
  const [aiDrugs, setAiDrugs] = useState([]);
  const [activeTemplate, setActiveTemplate] = useState(null);
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [showDrugPicker, setShowDrugPicker] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [view, setView] = useState("desktop");

  const handleLogin = () => { setPage("app"); setSelectedPatient(patients[0]); };

  const addDrug = (drug) => {
    if (!rxItems.find(r => r.drug === drug.name)) {
      setRxItems([...rxItems, { drug: drug.name, dose: drug.doseForms[0] === "Tablet" ? "1 tablet" : drug.doseForms[0] === "Capsule" ? "1 capsule" : "10ml", freq: "3 times/day", duration: "5 days", meal: "After meal" }]);
    }
    setShowDrugPicker(false);
    setDrugSearch("");
  };

  const removeDrug = (idx) => setRxItems(rxItems.filter((_, i) => i !== idx));

  const updateRxItem = (idx, field, val) => {
    const copy = [...rxItems];
    copy[idx] = { ...copy[idx], [field]: val };
    setRxItems(copy);
  };

  const loadTemplate = (name) => {
    setActiveTemplate(name);
    if (templates[name]) {
      setRxItems([...templates[name]]);
    }
  };

  const handleAiSuggest = () => {
    const words = symptomInput.toLowerCase().split(/[\s,]+/);
    const suggestions = [];
    words.forEach(w => { if (aiSuggestions[w]) suggestions.push(...aiSuggestions[w]); });
    setAiDrugs([...new Set(suggestions)]);
  };

  const savePrescription = () => {
    setSavedMsg("Prescription saved!");
    setTimeout(() => setSavedMsg(""), 2000);
  };

  const font = "'DM Sans', 'Outfit', system-ui, sans-serif";

  // ─── LOGIN SCREEN ───
  if (page === "login") {
    return (
      <div style={{ fontFamily: font, minHeight: 500, display: "flex", alignItems: "center", justifyContent: "center", background: C.n[50], borderRadius: 16, padding: 40 }}>
        <div style={{ width: 360, textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 32 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16, fontWeight: 600 }}>M+</div>
            <span style={{ fontSize: 24, fontWeight: 500, color: C.n[900], letterSpacing: "-0.02em" }}>MedCare</span>
          </div>
          <p style={{ fontSize: 13, color: C.n[600], marginBottom: 28 }}>Patient management for modern clinics</p>

          <Card style={{ padding: 28, textAlign: "left" }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, color: C.n[600], display: "block", marginBottom: 6 }}>Mobile number or email</label>
              <input defaultValue="+880 1712-345678" style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, fontSize: 13, color: C.n[900], outline: "none", boxSizing: "border-box", background: C.n[0] }} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, color: C.n[600], display: "block", marginBottom: 6 }}>Password</label>
              <input type="password" defaultValue="password123" style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, fontSize: 13, color: C.n[900], outline: "none", boxSizing: "border-box", background: C.n[0] }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <label style={{ fontSize: 11, color: C.n[600], display: "flex", alignItems: "center", gap: 6 }}>
                <input type="checkbox" defaultChecked style={{ accentColor: C.pri[400] }} /> Remember me
              </label>
              <span style={{ fontSize: 11, color: C.pri[400], cursor: "pointer" }}>Forgot password?</span>
            </div>
            <button onClick={handleLogin} style={{ width: "100%", padding: "11px 20px", borderRadius: 8, border: "none", background: C.pri[400], color: "#fff", fontSize: 14, fontWeight: 500, cursor: "pointer", marginBottom: 12, transition: "opacity .15s" }}>
              Sign in as Doctor
            </button>
            <div style={{ textAlign: "center", fontSize: 11, color: C.n[600] }}>
              Patient? <span style={{ color: C.pri[400], cursor: "pointer" }}>Sign in here</span>
            </div>
          </Card>

          <div style={{ marginTop: 20, display: "flex", justifyContent: "center", gap: 4, alignItems: "center" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.pri[400] }} />
            <span style={{ fontSize: 10, color: C.n[600] }}>Offline-ready · Encrypted · HIPAA compliant</span>
          </div>
        </div>
      </div>
    );
  }

  // ─── APP SHELL ───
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

  const filteredDrugs = drugDB.filter(d =>
    d.name.toLowerCase().includes(drugSearch.toLowerCase()) ||
    d.category.toLowerCase().includes(drugSearch.toLowerCase())
  );

  // ─── PRESCRIPTION PAGE CONTENT (Desktop) ───
  const PrescriptionDesktop = () => (
    <div style={{ display: "flex", gap: 16, height: "100%" }}>
      {/* Left: Patient panel */}
      <div style={{ width: 280, flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Queue */}
        <Card style={{ padding: "12px 14px" }}>
          <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
            <span>Patient queue</span>
            <span style={{ fontSize: 10, color: C.n[500] }}>{patients.length} waiting</span>
          </div>
          {patients.map(p => (
            <div key={p.id} onClick={() => { setSelectedPatient(p); setRxItems([]); setActiveTemplate(null); setAiDrugs([]); setSymptomInput(""); setDiagnosis(""); setNotes(""); }}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 6px", borderRadius: 8, cursor: "pointer", marginBottom: 2,
                background: selectedPatient?.id === p.id ? C.pri[50] : "transparent",
                transition: "background 0.1s"
              }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: colorOf(p.color).bg, color: colorOf(p.color).fg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 500, flexShrink: 0 }}>{p.init}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                <div style={{ fontSize: 10, color: C.n[600] }}>{p.type} · {p.token}</div>
              </div>
              {p.type === "Urgent" && <Pill bg={C.danger[50]} fg={C.danger[800]}>Urgent</Pill>}
            </div>
          ))}
        </Card>

        {/* Patient info */}
        {selectedPatient && (
          <Card style={{ padding: "14px", flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: colorOf(selectedPatient.color).bg, color: colorOf(selectedPatient.color).fg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 500 }}>{selectedPatient.init}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{selectedPatient.name}</div>
                <div style={{ fontSize: 11, color: C.n[600] }}>{selectedPatient.age}y · {selectedPatient.gender} · {selectedPatient.phone}</div>
              </div>
            </div>

            <div style={{ fontSize: 11, fontWeight: 500, color: C.n[600], marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>Vitals</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 14 }}>
              {Object.entries(selectedPatient.vitals).map(([k, v]) => (
                <div key={k} style={{ background: C.n[100], borderRadius: 6, padding: "6px 8px" }}>
                  <div style={{ fontSize: 9, color: C.n[500], textTransform: "uppercase" }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>

            {selectedPatient.allergies.length > 0 && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.danger[800], marginBottom: 4 }}>Allergies</div>
                <div style={{ display: "flex", gap: 4 }}>
                  {selectedPatient.allergies.map(a => <Pill key={a} bg={C.danger[50]} fg={C.danger[800]}>{a}</Pill>)}
                </div>
              </div>
            )}

            <div style={{ fontSize: 11, fontWeight: 500, color: C.n[600], marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.04em" }}>History</div>
            {selectedPatient.history.map((h, i) => (
              <div key={i} style={{ fontSize: 11, color: C.n[800], padding: "4px 0", borderBottom: i < selectedPatient.history.length - 1 ? `0.5px solid ${C.n[200]}` : "none" }}>{h}</div>
            ))}
          </Card>
        )}
      </div>

      {/* Center: Prescription builder */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>
        {/* AI assist bar */}
        <Card style={{ padding: "12px 16px" }}>
          <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 18, height: 18, borderRadius: "50%", background: "linear-gradient(135deg, #1D9E75, #378ADD)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 600 }}>AI</span>
            AI prescription assistant
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input value={symptomInput} onChange={e => setSymptomInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleAiSuggest()}
              placeholder="Type symptoms: fever, cold, pain, infection, allergy..."
              style={{ flex: 1, padding: "8px 12px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, fontSize: 12, outline: "none", background: C.n[0], color: C.n[900] }} />
            <button onClick={handleAiSuggest} style={{ padding: "8px 18px", borderRadius: 8, border: "none", background: C.pri[400], color: "#fff", fontSize: 12, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap" }}>Suggest drugs</button>
          </div>
          {aiDrugs.length > 0 && (
            <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
              <span style={{ fontSize: 10, color: C.n[500], alignSelf: "center" }}>Suggested:</span>
              {aiDrugs.map(d => {
                const drug = drugDB.find(x => x.name === d);
                const alreadyAdded = rxItems.find(r => r.drug === d);
                const hasAllergy = selectedPatient?.allergies.some(a => d.toLowerCase().includes(a.toLowerCase().split(" ")[0]));
                return (
                  <button key={d} onClick={() => drug && !alreadyAdded && !hasAllergy && addDrug(drug)}
                    style={{ padding: "4px 12px", borderRadius: 8, fontSize: 11, cursor: alreadyAdded || hasAllergy ? "default" : "pointer",
                      border: hasAllergy ? `1px solid ${C.danger[400]}` : `0.5px solid ${alreadyAdded ? C.pri[400] : C.n[200]}`,
                      background: hasAllergy ? C.danger[50] : alreadyAdded ? C.pri[50] : C.n[0],
                      color: hasAllergy ? C.danger[800] : alreadyAdded ? C.pri[600] : C.n[800],
                      opacity: alreadyAdded ? 0.6 : 1
                    }}>
                    {hasAllergy ? "⚠ " : alreadyAdded ? "✓ " : "+ "}{d}
                  </button>
                );
              })}
            </div>
          )}
        </Card>

        {/* Templates */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, color: C.n[500], alignSelf: "center", marginRight: 4 }}>Templates:</span>
          {Object.keys(templates).map(t => (
            <button key={t} onClick={() => loadTemplate(t)} style={{
              padding: "5px 14px", borderRadius: 8, fontSize: 11, cursor: "pointer",
              border: `0.5px solid ${activeTemplate === t ? C.pri[400] : C.n[200]}`,
              background: activeTemplate === t ? C.pri[50] : C.n[0],
              color: activeTemplate === t ? C.pri[600] : C.n[600],
              fontWeight: activeTemplate === t ? 500 : 400
            }}>{t}</button>
          ))}
        </div>

        {/* Drug list */}
        <Card style={{ flex: 1, padding: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: `0.5px solid ${C.n[200]}` }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Prescription ({rxItems.length} drugs)</span>
            <button onClick={() => setShowDrugPicker(true)} style={{ padding: "5px 14px", borderRadius: 8, border: `1px dashed ${C.n[300]}`, background: "transparent", color: C.pri[400], fontSize: 11, fontWeight: 500, cursor: "pointer" }}>+ Add drug</button>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "0 16px" }}>
            {rxItems.length === 0 && (
              <div style={{ textAlign: "center", padding: "40px 20px", color: C.n[500] }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>℞</div>
                <div style={{ fontSize: 13 }}>No drugs added yet</div>
                <div style={{ fontSize: 11, marginTop: 4 }}>Use AI suggestions, templates, or add manually</div>
              </div>
            )}
            {rxItems.map((item, idx) => (
              <div key={idx} style={{ padding: "12px 0", borderBottom: idx < rxItems.length - 1 ? `0.5px solid ${C.n[200]}` : "none" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{item.drug}</span>
                  <button onClick={() => removeDrug(idx)} style={{ background: "none", border: "none", color: C.danger[400], cursor: "pointer", fontSize: 14, padding: "2px 6px" }}>×</button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
                  {[
                    { label: "Dose", field: "dose", opts: ["1 tablet", "2 tablets", "1 capsule", "5ml", "10ml"] },
                    { label: "Frequency", field: "freq", opts: ["1 time/day", "2 times/day", "3 times/day", "4 times/day", "As needed"] },
                    { label: "Duration", field: "duration", opts: ["3 days", "5 days", "7 days", "10 days", "14 days", "30 days"] },
                    { label: "Timing", field: "meal", opts: ["Before meal", "After meal", "Morning", "At night", "Empty stomach"] },
                  ].map(f => (
                    <div key={f.field}>
                      <div style={{ fontSize: 9, color: C.n[500], marginBottom: 3, textTransform: "uppercase" }}>{f.label}</div>
                      <select value={item[f.field]} onChange={e => updateRxItem(idx, f.field, e.target.value)}
                        style={{ width: "100%", padding: "5px 6px", borderRadius: 6, border: `0.5px solid ${C.n[200]}`, fontSize: 11, color: C.n[900], background: C.n[0], outline: "none" }}>
                        {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Diagnosis + Notes + Save */}
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: C.n[500], marginBottom: 4, textTransform: "uppercase" }}>Diagnosis</div>
            <input value={diagnosis} onChange={e => setDiagnosis(e.target.value)} placeholder="e.g., Acute viral fever with rhinitis"
              style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, fontSize: 12, outline: "none", boxSizing: "border-box", background: C.n[0], color: C.n[900] }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: C.n[500], marginBottom: 4, textTransform: "uppercase" }}>Notes / advice</div>
            <input value={notes} onChange={e => setNotes(e.target.value)} placeholder="Rest, drink fluids, follow-up in 5 days..."
              style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, fontSize: 12, outline: "none", boxSizing: "border-box", background: C.n[0], color: C.n[900] }} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={savePrescription} style={{ flex: 1, padding: "11px 20px", borderRadius: 8, border: "none", background: C.pri[400], color: "#fff", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            Save & print prescription
          </button>
          <button style={{ padding: "11px 20px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, background: C.n[0], color: C.n[600], fontSize: 13, cursor: "pointer" }}>
            Save as template
          </button>
        </div>
        {savedMsg && <div style={{ textAlign: "center", fontSize: 12, color: C.pri[400], fontWeight: 500, padding: 4 }}>{savedMsg}</div>}
      </div>
    </div>
  );

  // ─── OPD PAGE ───
  const OPDPage = () => (
    <div>
      <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>OPD queue management</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 20 }}>
        <div style={{ background: C.n[100], borderRadius: 10, padding: "12px 14px" }}><div style={{ fontSize: 10, color: C.n[600] }}>Total today</div><div style={{ fontSize: 22, fontWeight: 500 }}>24</div></div>
        <div style={{ background: C.pri[50], borderRadius: 10, padding: "12px 14px" }}><div style={{ fontSize: 10, color: C.pri[600] }}>Completed</div><div style={{ fontSize: 22, fontWeight: 500, color: C.pri[600] }}>18</div></div>
        <div style={{ background: C.warn[50], borderRadius: 10, padding: "12px 14px" }}><div style={{ fontSize: 10, color: C.warn[800] }}>Waiting</div><div style={{ fontSize: 22, fontWeight: 500, color: C.warn[800] }}>6</div></div>
      </div>
      <Card style={{ padding: "4px 14px" }}>
        {patients.map((p, i) => (
          <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: i < patients.length - 1 ? `0.5px solid ${C.n[200]}` : "none" }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: colorOf(p.color).bg, color: colorOf(p.color).fg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 500 }}>{p.init}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div><div style={{ fontSize: 11, color: C.n[600] }}>{p.phone} · {p.age}y/{p.gender}</div></div>
            <Pill bg={colorOf(p.color).bg} fg={colorOf(p.color).fg}>{p.type}</Pill>
            <Pill bg={C.n[100]} fg={C.n[800]}>{p.token}</Pill>
            <button onClick={() => { setSelectedPatient(p); setActiveTab("prescription"); setRxItems([]); }} style={{ padding: "5px 12px", borderRadius: 6, border: "none", background: C.pri[400], color: "#fff", fontSize: 11, cursor: "pointer" }}>Prescribe</button>
          </div>
        ))}
      </Card>
    </div>
  );

  // ─── IPD PAGE ───
  const IPDPage = () => (
    <div>
      <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>IPD ward management</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 20 }}>
        <div style={{ background: C.n[100], borderRadius: 10, padding: "12px 14px" }}><div style={{ fontSize: 10, color: C.n[600] }}>Total beds</div><div style={{ fontSize: 22, fontWeight: 500 }}>12</div></div>
        <div style={{ background: C.pri[50], borderRadius: 10, padding: "12px 14px" }}><div style={{ fontSize: 10, color: C.pri[600] }}>Occupied</div><div style={{ fontSize: 22, fontWeight: 500, color: C.pri[600] }}>4</div></div>
        <div style={{ background: C.danger[50], borderRadius: 10, padding: "12px 14px" }}><div style={{ fontSize: 10, color: C.danger[800] }}>Critical</div><div style={{ fontSize: 22, fontWeight: 500, color: C.danger[800] }}>1</div></div>
        <div style={{ background: C.info[50], borderRadius: 10, padding: "12px 14px" }}><div style={{ fontSize: 10, color: C.info[800] }}>Discharge</div><div style={{ fontSize: 22, fontWeight: 500, color: C.info[800] }}>1</div></div>
      </div>
      <Card style={{ padding: "4px 14px" }}>
        {ipdData.map((p, i) => (
          <div key={p.bed} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < ipdData.length - 1 ? `0.5px solid ${C.n[200]}` : "none" }}>
            <div style={{ width: 40, height: 26, borderRadius: 6, background: C.info[50], color: C.info[800], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600 }}>{p.bed}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div><div style={{ fontSize: 11, color: C.n[600] }}>{p.diagnosis} · Admitted {p.admitted}</div></div>
            <Pill bg={colorOf(p.color).bg} fg={colorOf(p.color).fg}>{p.status}</Pill>
            <button style={{ padding: "5px 12px", borderRadius: 6, border: `0.5px solid ${C.n[200]}`, background: C.n[0], color: C.n[600], fontSize: 11, cursor: "pointer" }}>Rounds</button>
          </div>
        ))}
      </Card>
    </div>
  );

  // ─── SETTINGS PAGE ───
  const SettingsPage = () => (
    <div>
      <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>Settings</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { title: "Profile", desc: "Doctor name, specialization, clinic info", icon: "◉" },
          { title: "Assistants & RBAC", desc: "Manage assistant accounts and permissions", icon: "⊕" },
          { title: "Prescription templates", desc: "Create, edit, delete medicine templates", icon: "℞" },
          { title: "Data export", desc: "Export patient data with date range filter", icon: "↓" },
          { title: "Data sharing", desc: "Control which data patients can access", icon: "⇄" },
          { title: "Security", desc: "Password, biometric lock, 2FA settings", icon: "⊛" },
          { title: "Offline & sync", desc: "Sync status, conflict resolution, storage", icon: "◎" },
        ].map(s => (
          <Card key={s.title} style={{ padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: C.n[100], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{s.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{s.title}</div>
              <div style={{ fontSize: 11, color: C.n[600] }}>{s.desc}</div>
            </div>
            <span style={{ color: C.n[500], fontSize: 14 }}>→</span>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderPage = () => {
    switch (activeTab) {
      case "prescription": return <PrescriptionDesktop />;
      case "opd": return <OPDPage />;
      case "ipd": return <IPDPage />;
      case "settings": return <SettingsPage />;
      case "patients": return <OPDPage />;
      case "chat": return <div style={{ textAlign: "center", padding: 60, color: C.n[500] }}><div style={{ fontSize: 28, marginBottom: 8 }}>◈</div><div style={{ fontSize: 14 }}>Live chat coming soon</div><div style={{ fontSize: 12, marginTop: 4 }}>Doctor-patient messaging with end-to-end encryption</div></div>;
      default: return <PrescriptionDesktop />;
    }
  };

  // ─── Drug picker modal ───
  const DrugPickerModal = () => showDrugPicker && (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, borderRadius: 12 }}
      onClick={() => setShowDrugPicker(false)}>
      <div onClick={e => e.stopPropagation()} style={{ width: 420, background: C.n[0], borderRadius: 12, border: `0.5px solid ${C.n[200]}`, padding: 20, maxHeight: 420, display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Add drug to prescription</div>
        <input autoFocus value={drugSearch} onChange={e => setDrugSearch(e.target.value)} placeholder="Search drugs..."
          style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, fontSize: 12, outline: "none", marginBottom: 12, boxSizing: "border-box", background: C.n[0], color: C.n[900] }} />
        <div style={{ flex: 1, overflowY: "auto" }}>
          {filteredDrugs.map(d => (
            <div key={d.name} onClick={() => addDrug(d)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 6px", borderRadius: 6, cursor: "pointer", marginBottom: 2 }}
              onMouseEnter={e => e.currentTarget.style.background = C.n[100]} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 500 }}>{d.name}</div>
                <div style={{ fontSize: 10, color: C.n[600] }}>{d.category} · {d.doseForms.join(", ")}</div>
              </div>
              {rxItems.find(r => r.drug === d.name) ? <Pill bg={C.pri[50]} fg={C.pri[600]}>Added</Pill> : <span style={{ fontSize: 18, color: C.pri[400] }}>+</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ─── MOBILE PRESCRIPTION ───
  const PrescriptionMobile = () => (
    <div style={{ padding: "0 14px 14px" }}>
      {/* Selected patient */}
      {selectedPatient && (
        <Card style={{ padding: 12, marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: colorOf(selectedPatient.color).bg, color: colorOf(selectedPatient.color).fg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 500 }}>{selectedPatient.init}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 500 }}>{selectedPatient.name}</div><div style={{ fontSize: 10, color: C.n[600] }}>{selectedPatient.age}y/{selectedPatient.gender} · {selectedPatient.phone}</div></div>
            <Pill bg={colorOf(selectedPatient.color).bg} fg={colorOf(selectedPatient.color).fg}>{selectedPatient.type}</Pill>
          </div>
          {selectedPatient.allergies.length > 0 && <div style={{ marginTop: 8, display: "flex", gap: 4 }}>{selectedPatient.allergies.map(a => <Pill key={a} bg={C.danger[50]} fg={C.danger[800]}>Allergy: {a}</Pill>)}</div>}
        </Card>
      )}

      {/* AI bar */}
      <Card style={{ padding: 10, marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <span style={{ width: 16, height: 16, borderRadius: "50%", background: "linear-gradient(135deg, #1D9E75, #378ADD)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 7, fontWeight: 600 }}>AI</span>
          <span style={{ fontSize: 11, fontWeight: 500 }}>AI assistant</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <input value={symptomInput} onChange={e => setSymptomInput(e.target.value)} placeholder="Symptoms: fever, cold..."
            style={{ flex: 1, padding: "7px 10px", borderRadius: 6, border: `0.5px solid ${C.n[200]}`, fontSize: 11, outline: "none", background: C.n[0], color: C.n[900] }} />
          <button onClick={handleAiSuggest} style={{ padding: "7px 12px", borderRadius: 6, border: "none", background: C.pri[400], color: "#fff", fontSize: 10, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap" }}>Suggest</button>
        </div>
        {aiDrugs.length > 0 && <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 4 }}>{aiDrugs.map(d => {
          const added = rxItems.find(r => r.drug === d);
          return <button key={d} onClick={() => { const drug = drugDB.find(x => x.name === d); if (drug && !added) addDrug(drug); }}
            style={{ padding: "3px 10px", borderRadius: 6, fontSize: 10, border: `0.5px solid ${added ? C.pri[400] : C.n[200]}`, background: added ? C.pri[50] : C.n[0], color: added ? C.pri[600] : C.n[800], cursor: "pointer" }}>{added ? "✓ " : "+ "}{d.split(" ")[0]}</button>;
        })}</div>}
      </Card>

      {/* Templates */}
      <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 10, paddingBottom: 4 }}>
        {Object.keys(templates).map(t => (
          <button key={t} onClick={() => loadTemplate(t)} style={{ padding: "5px 12px", borderRadius: 6, fontSize: 10, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
            border: `0.5px solid ${activeTemplate === t ? C.pri[400] : C.n[200]}`, background: activeTemplate === t ? C.pri[50] : C.n[0], color: activeTemplate === t ? C.pri[600] : C.n[600] }}>{t}</button>
        ))}
      </div>

      {/* Rx list */}
      <Card style={{ padding: "10px 12px", marginBottom: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 500 }}>Rx ({rxItems.length})</span>
          <button onClick={() => setShowDrugPicker(true)} style={{ padding: "3px 10px", borderRadius: 6, border: `1px dashed ${C.n[300]}`, background: "transparent", color: C.pri[400], fontSize: 10, cursor: "pointer" }}>+ Add</button>
        </div>
        {rxItems.length === 0 && <div style={{ textAlign: "center", padding: "20px 0", color: C.n[500], fontSize: 11 }}>No drugs added</div>}
        {rxItems.map((item, idx) => (
          <div key={idx} style={{ padding: "8px 0", borderBottom: idx < rxItems.length - 1 ? `0.5px solid ${C.n[200]}` : "none" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 500 }}>{item.drug}</span>
              <button onClick={() => removeDrug(idx)} style={{ background: "none", border: "none", color: C.danger[400], fontSize: 12, cursor: "pointer", padding: 0 }}>×</button>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <Pill bg={C.n[100]} fg={C.n[800]}>{item.dose}</Pill>
              <Pill bg={C.n[100]} fg={C.n[800]}>{item.freq}</Pill>
              <Pill bg={C.n[100]} fg={C.n[800]}>{item.duration}</Pill>
              <Pill bg={C.n[100]} fg={C.n[800]}>{item.meal}</Pill>
            </div>
          </div>
        ))}
      </Card>

      <button onClick={savePrescription} style={{ width: "100%", padding: "11px 20px", borderRadius: 8, border: "none", background: C.pri[400], color: "#fff", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Save & print</button>
      {savedMsg && <div style={{ textAlign: "center", fontSize: 12, color: C.pri[400], fontWeight: 500, marginTop: 6 }}>{savedMsg}</div>}
    </div>
  );

  return (
    <div style={{ fontFamily: font, color: C.n[900] }}>
      {/* View toggle */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 22, height: 22, borderRadius: 5, background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 600 }}>M+</div>
          <span style={{ fontSize: 13, fontWeight: 500 }}>MedCare</span>
        </div>
        <div style={{ display: "flex", gap: 3, background: C.n[100], borderRadius: 7, padding: 2, marginLeft: 8 }}>
          {["desktop", "mobile"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{ padding: "4px 12px", borderRadius: 5, border: "none", cursor: "pointer", fontSize: 11, fontWeight: 500,
              background: view === v ? "#fff" : "transparent", color: view === v ? C.n[900] : C.n[600],
              boxShadow: view === v ? "0 1px 2px rgba(0,0,0,0.06)" : "none" }}>{v === "desktop" ? "Desktop" : "Mobile"}</button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 5 }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: C.pri[400] }} />
          <span style={{ fontSize: 10, color: C.n[600] }}>Synced</span>
        </div>
      </div>

      {/* ════════════ DESKTOP ════════════ */}
      {view === "desktop" && (
        <div style={{ border: `0.5px solid ${C.n[200]}`, borderRadius: 12, overflow: "hidden", background: C.n[50], minHeight: 640, position: "relative" }}>
          {/* Top nav bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", height: 52, background: C.n[0], borderBottom: `0.5px solid ${C.n[200]}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 600 }}>M+</div>
              <span style={{ fontSize: 15, fontWeight: 500, marginRight: 24 }}>MedCare</span>
              <div style={{ display: "flex", gap: 2 }}>
                {tabs.map(t => (
                  <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
                    padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12,
                    background: activeTab === t.id ? C.pri[50] : "transparent",
                    color: activeTab === t.id ? C.pri[600] : C.n[600],
                    fontWeight: activeTab === t.id ? 500 : 400,
                    display: "flex", alignItems: "center", gap: 5, transition: "all 0.1s"
                  }}>
                    <span style={{ fontSize: 13 }}>{t.icon}</span> {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ position: "relative" }}>
                <input placeholder="Search patient by mobile..." style={{ padding: "6px 10px 6px 28px", borderRadius: 7, border: `0.5px solid ${C.n[200]}`, fontSize: 11, width: 190, outline: "none", background: C.n[0], color: C.n[900] }} />
                <span style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", fontSize: 12, color: C.n[500] }}>⌕</span>
              </div>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 500, cursor: "pointer" }}>DR</div>
            </div>
          </div>

          {/* Page content */}
          <div style={{ padding: 20, minHeight: 580 }}>
            {renderPage()}
          </div>

          <DrugPickerModal />
        </div>
      )}

      {/* ════════════ MOBILE ════════════ */}
      {view === "mobile" && (
        <div style={{ width: 375, margin: "0 auto", border: `0.5px solid ${C.n[200]}`, borderRadius: 32, padding: 10, background: C.n[100] }}>
          <div style={{ borderRadius: 24, overflow: "hidden", background: C.n[50], height: 740, display: "flex", flexDirection: "column", position: "relative" }}>
            {/* Status bar */}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 18px", fontSize: 10, color: C.n[600] }}>
              <span style={{ fontWeight: 500 }}>5:04 PM</span>
              <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: C.pri[400] }} />
                <span>Synced</span>
              </div>
            </div>

            {/* Top bar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 14px 10px", background: C.n[0], borderBottom: `0.5px solid ${C.n[200]}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 24, height: 24, borderRadius: 5, background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 600 }}>M+</div>
                <span style={{ fontSize: 14, fontWeight: 500 }}>
                  {activeTab === "prescription" ? "Prescription" : activeTab === "opd" ? "OPD" : activeTab === "ipd" ? "IPD" : activeTab === "chat" ? "Chat" : "Settings"}
                </span>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 13, color: C.n[600] }}>⌕</span>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: C.pri[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 500 }}>DR</div>
              </div>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflowY: "auto", paddingTop: 12 }}>
              {activeTab === "prescription" && <PrescriptionMobile />}
              {activeTab === "opd" && <div style={{ padding: "0 14px" }}><OPDPage /></div>}
              {activeTab === "ipd" && <div style={{ padding: "0 14px" }}><IPDPage /></div>}
              {activeTab === "settings" && <div style={{ padding: "0 14px" }}><SettingsPage /></div>}
              {activeTab === "chat" && <div style={{ textAlign: "center", padding: 60, color: C.n[500] }}><div style={{ fontSize: 24 }}>◈</div><div style={{ fontSize: 12, marginTop: 6 }}>Chat coming soon</div></div>}
            </div>

            {/* Bottom nav */}
            <div style={{ display: "flex", justifyContent: "space-around", padding: "6px 0 14px", background: C.n[0], borderTop: `0.5px solid ${C.n[200]}` }}>
              {mobileTabs.map(t => (
                <div key={t.id} onClick={() => setActiveTab(t.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer",
                  color: activeTab === t.id ? C.pri[400] : C.n[500] }}>
                  <div style={{ width: 22, height: 22, borderRadius: 5,
                    background: activeTab === t.id ? C.pri[400] : C.n[200],
                    color: activeTab === t.id ? "#fff" : C.n[600],
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>{t.icon}</div>
                  <span style={{ fontSize: 9, fontWeight: activeTab === t.id ? 500 : 400 }}>{t.label}</span>
                </div>
              ))}
            </div>

            {/* Drug picker mobile */}
            {showDrugPicker && (
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, top: "30%", background: C.n[0], borderTopLeftRadius: 16, borderTopRightRadius: 16, border: `0.5px solid ${C.n[200]}`, padding: 16, display: "flex", flexDirection: "column", zIndex: 50 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>Add drug</span>
                  <button onClick={() => setShowDrugPicker(false)} style={{ background: "none", border: "none", fontSize: 16, cursor: "pointer", color: C.n[600] }}>×</button>
                </div>
                <input autoFocus value={drugSearch} onChange={e => setDrugSearch(e.target.value)} placeholder="Search..."
                  style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: `0.5px solid ${C.n[200]}`, fontSize: 12, outline: "none", marginBottom: 8, boxSizing: "border-box", background: C.n[0], color: C.n[900] }} />
                <div style={{ flex: 1, overflowY: "auto" }}>
                  {filteredDrugs.map(d => (
                    <div key={d.name} onClick={() => addDrug(d)} style={{ padding: "8px 4px", borderBottom: `0.5px solid ${C.n[200]}`, cursor: "pointer" }}>
                      <div style={{ fontSize: 12, fontWeight: 500 }}>{d.name}</div>
                      <div style={{ fontSize: 10, color: C.n[600] }}>{d.category}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
