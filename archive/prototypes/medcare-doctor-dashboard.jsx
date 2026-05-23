import { useState } from "react";

// ═══════════════════════════════════════════════════════════════
// MEDCARE DESIGN SYSTEM — Figma Token Reference
// ═══════════════════════════════════════════════════════════════
// Colors (copy these as Figma variables):
//   Primary:      #0F6E56 (dark), #1D9E75 (main), #5DCAA5 (light), #E1F5EE (bg)
//   Warning:      #854F0B (dark), #EF9F27 (main), #FAEEDA (bg)
//   Danger:       #A32D2D (dark), #E24B4A (main), #FCEBEB (bg)
//   Info:         #185FA5 (dark), #378ADD (main), #E6F1FB (bg)
//   Neutral:      #1A1A1A (text), #6B6B6B (secondary), #999 (tertiary)
//   Surface:      #FFFFFF (card), #F7F7F5 (page bg), #F0F0EE (stat bg)
//   Border:       #E5E5E3 (default), #D4D4D2 (hover)
//
// Typography (Figma text styles):
//   Display:   20px / 500 weight / -0.01em tracking
//   Title:     15px / 500 weight
//   Body:      13px / 400 weight
//   Caption:   11px / 400 weight
//   Micro:     10px / 400 weight
//
// Spacing scale: 4, 6, 8, 10, 12, 16, 20, 24, 32
// Border radius: 6px (small), 8px (medium), 12px (large), 16px (xl), 50% (circle)
// Border width: 0.5px (default), 1px (active)
// ═══════════════════════════════════════════════════════════════

const colors = {
  primary: { 50: "#E1F5EE", 100: "#9FE1CB", 400: "#1D9E75", 600: "#0F6E56", 800: "#085041" },
  warning: { 50: "#FAEEDA", 400: "#EF9F27", 800: "#854F0B" },
  danger: { 50: "#FCEBEB", 400: "#E24B4A", 800: "#A32D2D" },
  info: { 50: "#E6F1FB", 400: "#378ADD", 800: "#185FA5" },
  neutral: { 0: "#FFFFFF", 50: "#F7F7F5", 100: "#F0F0EE", 200: "#E5E5E3", 300: "#D4D4D2", 500: "#999", 600: "#6B6B6B", 900: "#1A1A1A" },
};

const navItems = [
  { icon: "⊞", label: "Dashboard", active: true },
  { icon: "☰", label: "OPD queue" },
  { icon: "⊟", label: "IPD ward" },
  { icon: "℞", label: "Prescriptions" },
  { icon: "⊕", label: "Patients" },
  { icon: "◎", label: "Templates" },
  { icon: "◈", label: "Chat" },
  { icon: "◐", label: "Reports" },
];

const bottomNav = [
  { icon: "⊞", label: "Assistants" },
  { icon: "⊛", label: "Settings" },
];

const opdQueue = [
  { name: "Fatima Khatun", phone: "+880 1712-XXXXXX", type: "Follow-up", token: "T-07", status: "inprogress", initials: "FK", color: "primary" },
  { name: "Akhtar Rahman", phone: "+880 1945-XXXXXX", type: "New", token: "T-08", status: "waiting", initials: "AR", color: "warning" },
  { name: "Sadia Begum", phone: "+880 1678-XXXXXX", type: "Urgent", token: "T-09", status: "urgent", initials: "SB", color: "danger" },
  { name: "Monir Hossain", phone: "+880 1834-XXXXXX", type: "New", token: "T-10", status: "waiting", initials: "MH", color: "info" },
  { name: "Taslima Akter", phone: "+880 1556-XXXXXX", type: "Follow-up", token: "T-11", status: "waiting", initials: "TA", color: "primary" },
];

const ipdPatients = [
  { bed: "B-3", name: "Rashida Sultana", status: "Stable", statusColor: "primary", admitted: "2d ago", diagnosis: "Pneumonia" },
  { bed: "B-5", name: "Kamal Uddin", status: "Observation", statusColor: "warning", admitted: "6h ago", diagnosis: "Chest pain" },
  { bed: "B-7", name: "Nusrat Jahan", status: "Critical", statusColor: "danger", admitted: "3d ago", diagnosis: "Dengue" },
  { bed: "B-9", name: "Hasan Ali", status: "Discharge", statusColor: "info", admitted: "5d ago", diagnosis: "Post-op recovery" },
];

const rxTemplates = ["Fever + cold", "Gastric", "Diabetes routine", "Hypertension", "Post-surgery", "Antibiotic course", "Pain management"];

const statusMap = {
  inprogress: { bg: colors.primary[50], color: colors.primary[600], label: "In progress" },
  waiting: { bg: colors.warning[50], color: colors.warning[800], label: "Waiting" },
  urgent: { bg: colors.danger[50], color: colors.danger[800], label: "Urgent" },
};

const colorMap = {
  primary: { bg: colors.primary[50], text: colors.primary[600] },
  warning: { bg: colors.warning[50], text: colors.warning[800] },
  danger: { bg: colors.danger[50], text: colors.danger[800] },
  info: { bg: colors.info[50], text: colors.info[800] },
};

const statusColorMap = {
  primary: { bg: colors.primary[50], text: colors.primary[600] },
  warning: { bg: colors.warning[50], text: colors.warning[800] },
  danger: { bg: colors.danger[50], text: colors.danger[800] },
  info: { bg: colors.info[50], text: colors.info[800] },
};

// ─── View Toggle ───
export default function MedCareDashboard() {
  const [view, setView] = useState("desktop");
  const [activeRx, setActiveRx] = useState("Fever + cold");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [mobileTab, setMobileTab] = useState("Home");

  return (
    <div style={{ fontFamily: "'Inter', 'SF Pro Display', -apple-system, sans-serif", color: colors.neutral[900], background: "transparent" }}>
      {/* View toggle */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <span style={{ fontSize: 14, fontWeight: 500 }}>MedCare</span>
        <span style={{ fontSize: 12, color: colors.neutral[600] }}>—</span>
        <div style={{ display: "flex", gap: 4, background: colors.neutral[100], borderRadius: 8, padding: 3 }}>
          {["desktop", "mobile"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{
              padding: "5px 14px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500,
              background: view === v ? "#fff" : "transparent",
              color: view === v ? colors.neutral[900] : colors.neutral[600],
              boxShadow: view === v ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
              transition: "all 0.15s"
            }}>
              {v === "desktop" ? "Desktop 1440px" : "Mobile 375px"}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: colors.primary[400] }} />
          <span style={{ fontSize: 11, color: colors.neutral[600] }}>Online — synced</span>
        </div>
      </div>

      {/* ═══════════════ DESKTOP VIEW ═══════════════ */}
      {view === "desktop" && (
        <div style={{ display: "flex", border: `0.5px solid ${colors.neutral[200]}`, borderRadius: 12, overflow: "hidden", background: colors.neutral[50], minHeight: 640 }}>
          {/* Sidebar — Figma: 220px fixed width */}
          <aside style={{ width: 220, background: "#fff", borderRight: `0.5px solid ${colors.neutral[200]}`, padding: "16px 10px", display: "flex", flexDirection: "column", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 8px 16px" }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: colors.primary[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 600 }}>M+</div>
              <span style={{ fontSize: 15, fontWeight: 500 }}>MedCare</span>
            </div>
            {navItems.map(item => (
              <div key={item.label} onClick={() => setActiveNav(item.label)} style={{
                display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, cursor: "pointer", fontSize: 13, marginBottom: 2,
                background: activeNav === item.label ? colors.primary[50] : "transparent",
                color: activeNav === item.label ? colors.primary[600] : colors.neutral[600],
                fontWeight: activeNav === item.label ? 500 : 400,
                transition: "all 0.12s"
              }}>
                <span style={{ width: 18, height: 18, borderRadius: 5, background: activeNav === item.label ? colors.primary[400] : colors.neutral[200], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, flexShrink: 0 }}>{item.icon}</span>
                {item.label}
              </div>
            ))}
            <div style={{ flex: 1 }} />
            {bottomNav.map(item => (
              <div key={item.label} onClick={() => setActiveNav(item.label)} style={{
                display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, cursor: "pointer", fontSize: 13, marginBottom: 2,
                background: activeNav === item.label ? colors.primary[50] : "transparent",
                color: activeNav === item.label ? colors.primary[600] : colors.neutral[600],
              }}>
                <span style={{ width: 18, height: 18, borderRadius: 5, background: colors.neutral[200], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </aside>

          {/* Main content */}
          <main style={{ flex: 1, padding: 24, overflowY: "auto" }}>
            {/* Top bar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <div>
                <h1 style={{ fontSize: 20, fontWeight: 500, margin: 0, letterSpacing: "-0.01em" }}>Good morning, Dr. Rahman</h1>
                <p style={{ fontSize: 12, color: colors.neutral[600], margin: "4px 0 0" }}>Saturday, April 4, 2026 — Chamber hours: 5:00 PM – 9:00 PM</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ position: "relative" }}>
                  <input
                    value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search by mobile no..."
                    style={{ padding: "7px 12px 7px 32px", borderRadius: 8, border: `0.5px solid ${colors.neutral[200]}`, fontSize: 12, width: 200, background: "#fff", color: colors.neutral[900], outline: "none" }}
                  />
                  <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: 13, color: colors.neutral[500] }}>⌕</span>
                </div>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: colors.danger[400], position: "relative" }}>
                  <span style={{ position: "absolute", top: -2, right: -2, width: 5, height: 5, borderRadius: "50%", background: colors.danger[400], border: "1.5px solid #fff" }} />
                </div>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: colors.primary[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 500, cursor: "pointer" }}>DR</div>
              </div>
            </div>

            {/* Stats row — Figma: 4-column grid, 10px gap */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 24 }}>
              {[
                { label: "OPD today", value: "24", change: "+3 from yesterday", up: true },
                { label: "IPD patients", value: "8", change: "2 discharge pending", up: false },
                { label: "In queue now", value: "6", change: "Next: Fatima K.", up: null },
                { label: "Prescriptions", value: "18", change: "Today's count", up: true },
              ].map((stat, i) => (
                <div key={i} style={{ background: colors.neutral[100], borderRadius: 10, padding: "14px 16px" }}>
                  <div style={{ fontSize: 11, color: colors.neutral[600], marginBottom: 4 }}>{stat.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: "-0.02em" }}>{stat.value}</div>
                  <div style={{ fontSize: 10, marginTop: 3, color: stat.up === true ? colors.primary[400] : stat.up === false ? colors.danger[400] : colors.neutral[600] }}>
                    {stat.up === true && "↑ "}{stat.up === false && "↓ "}{stat.change}
                  </div>
                </div>
              ))}
            </div>

            {/* Two columns — Figma: 1fr 1fr grid, 16px gap */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
              {/* OPD Queue */}
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>OPD queue</span>
                  <span style={{ fontSize: 11, color: colors.primary[400], cursor: "pointer" }}>View all →</span>
                </div>
                <div style={{ background: "#fff", border: `0.5px solid ${colors.neutral[200]}`, borderRadius: 12, padding: "4px 14px" }}>
                  {opdQueue.map((p, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: i < opdQueue.length - 1 ? `0.5px solid ${colors.neutral[200]}` : "none", cursor: "pointer" }}>
                      <div style={{ width: 34, height: 34, borderRadius: "50%", background: colorMap[p.color].bg, color: colorMap[p.color].text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 500, flexShrink: 0 }}>{p.initials}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                        <div style={{ fontSize: 10, color: colors.neutral[600] }}>{p.phone} · {p.type}</div>
                      </div>
                      <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 12, fontWeight: 500, background: statusMap[p.status].bg, color: statusMap[p.status].color }}>{p.token}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* IPD Ward */}
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>IPD ward</span>
                  <span style={{ fontSize: 11, color: colors.primary[400], cursor: "pointer" }}>View all →</span>
                </div>
                <div style={{ background: "#fff", border: `0.5px solid ${colors.neutral[200]}`, borderRadius: 12, padding: "4px 14px" }}>
                  {ipdPatients.map((p, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: i < ipdPatients.length - 1 ? `0.5px solid ${colors.neutral[200]}` : "none", cursor: "pointer" }}>
                      <div style={{ width: 34, height: 22, borderRadius: 5, background: colors.info[50], color: colors.info[800], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600 }}>{p.bed}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                        <div style={{ fontSize: 10, color: colors.neutral[600] }}>{p.diagnosis} · {p.admitted}</div>
                      </div>
                      <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 12, fontWeight: 500, background: statusColorMap[p.statusColor].bg, color: statusColorMap[p.statusColor].text }}>{p.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Prescription */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>Quick prescription</span>
                <span style={{ fontSize: 11, color: colors.primary[400], cursor: "pointer" }}>All templates →</span>
              </div>
              <div style={{ background: "#fff", border: `0.5px solid ${colors.neutral[200]}`, borderRadius: 12, padding: 16 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                  {rxTemplates.map(t => (
                    <button key={t} onClick={() => setActiveRx(t)} style={{
                      padding: "5px 14px", borderRadius: 8, border: `0.5px solid ${activeRx === t ? colors.primary[400] : colors.neutral[200]}`, fontSize: 12, cursor: "pointer",
                      background: activeRx === t ? colors.primary[50] : "#fff",
                      color: activeRx === t ? colors.primary[600] : colors.neutral[600],
                      fontWeight: activeRx === t ? 500 : 400,
                      transition: "all 0.12s"
                    }}>{t}</button>
                  ))}
                  <button style={{ padding: "5px 14px", borderRadius: 8, border: `1px dashed ${colors.neutral[300]}`, fontSize: 12, cursor: "pointer", background: "transparent", color: colors.neutral[500] }}>+ New</button>
                </div>
                <button style={{ width: "100%", padding: "10px 20px", borderRadius: 8, border: "none", background: colors.primary[400], color: "#fff", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "opacity 0.12s" }}
                  onMouseEnter={e => e.target.style.opacity = "0.9"} onMouseLeave={e => e.target.style.opacity = "1"}>
                  Start prescription for next patient →
                </button>
              </div>
            </div>

            {/* Recent activity */}
            <div>
              <span style={{ fontSize: 14, fontWeight: 500 }}>Recent activity</span>
              <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { time: "4:32 PM", action: "Prescription created for Fatima Khatun", type: "rx" },
                  { time: "4:15 PM", action: "Nusrat Jahan moved to critical", type: "alert" },
                  { time: "3:50 PM", action: "New patient Monir Hossain registered", type: "new" },
                  { time: "3:30 PM", action: "Hasan Ali discharge summary prepared", type: "dc" },
                ].map((a, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: "#fff", borderRadius: 8, border: `0.5px solid ${colors.neutral[200]}` }}>
                    <span style={{ fontSize: 11, color: colors.neutral[500], width: 54, flexShrink: 0 }}>{a.time}</span>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: a.type === "alert" ? colors.danger[400] : a.type === "rx" ? colors.primary[400] : a.type === "new" ? colors.info[400] : colors.warning[400], flexShrink: 0 }} />
                    <span style={{ fontSize: 12, color: colors.neutral[900] }}>{a.action}</span>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      )}

      {/* ═══════════════ MOBILE VIEW ═══════════════ */}
      {view === "mobile" && (
        <div style={{ width: 375, margin: "0 auto", border: `0.5px solid ${colors.neutral[200]}`, borderRadius: 32, padding: 10, background: colors.neutral[100] }}>
          <div style={{ borderRadius: 24, overflow: "hidden", background: colors.neutral[50], height: 720, display: "flex", flexDirection: "column" }}>
            {/* Status bar */}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 20px", fontSize: 11, color: colors.neutral[600] }}>
              <span style={{ fontWeight: 500 }}>5:04 PM</span>
              <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: colors.primary[400] }} />
                <span>Synced</span>
              </div>
            </div>

            {/* Top bar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 16px 12px", background: "#fff", borderBottom: `0.5px solid ${colors.neutral[200]}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 26, height: 26, borderRadius: 6, background: colors.primary[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 600 }}>M+</div>
                <span style={{ fontSize: 16, fontWeight: 500 }}>MedCare</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 14 }}>⌕</span>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: colors.primary[400], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 500 }}>DR</div>
              </div>
            </div>

            {/* Scrollable content */}
            <div style={{ flex: 1, overflowY: "auto", padding: 0 }}>
              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: "14px 14px 6px" }}>
                {[
                  { label: "OPD today", value: "24" },
                  { label: "In queue", value: "6" },
                  { label: "IPD beds", value: "8" },
                  { label: "Rx today", value: "18" },
                ].map((s, i) => (
                  <div key={i} style={{ background: colors.neutral[100], borderRadius: 10, padding: "10px 12px" }}>
                    <div style={{ fontSize: 10, color: colors.neutral[600] }}>{s.label}</div>
                    <div style={{ fontSize: 20, fontWeight: 500 }}>{s.value}</div>
                  </div>
                ))}
              </div>

              {/* Next patient */}
              <div style={{ padding: "12px 14px 0" }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Next patient</div>
                <div style={{ background: "#fff", border: `0.5px solid ${colors.neutral[200]}`, borderRadius: 12, padding: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 38, height: 38, borderRadius: "50%", background: colors.primary[50], color: colors.primary[600], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 500 }}>FK</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>Fatima Khatun</div>
                      <div style={{ fontSize: 11, color: colors.neutral[600] }}>+880 1712-XXXXXX · Follow-up</div>
                    </div>
                    <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 12, fontWeight: 500, background: colors.primary[50], color: colors.primary[600] }}>T-07</span>
                  </div>
                  <button style={{ width: "100%", padding: "9px 16px", borderRadius: 8, border: "none", background: colors.primary[400], color: "#fff", fontSize: 12, fontWeight: 500, cursor: "pointer", marginTop: 10 }}>
                    Start consultation →
                  </button>
                </div>
              </div>

              {/* Queue */}
              <div style={{ padding: "14px 14px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>Queue ({opdQueue.length - 1} more)</span>
                  <span style={{ fontSize: 11, color: colors.primary[400] }}>View all</span>
                </div>
                <div style={{ background: "#fff", border: `0.5px solid ${colors.neutral[200]}`, borderRadius: 12, padding: "2px 12px" }}>
                  {opdQueue.slice(1).map((p, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 0", borderBottom: i < opdQueue.length - 2 ? `0.5px solid ${colors.neutral[200]}` : "none" }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: colorMap[p.color].bg, color: colorMap[p.color].text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 500, flexShrink: 0 }}>{p.initials}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 500 }}>{p.name}</div>
                        <div style={{ fontSize: 10, color: colors.neutral[600] }}>{p.type} · {p.token}</div>
                      </div>
                      <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 10, fontWeight: 500, background: statusMap[p.status].bg, color: statusMap[p.status].color }}>{statusMap[p.status].label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* IPD alerts */}
              <div style={{ padding: "14px 14px 0" }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>IPD alerts</div>
                <div style={{ background: "#fff", border: `0.5px solid ${colors.neutral[200]}`, borderRadius: 12, padding: "2px 12px" }}>
                  {ipdPatients.filter(p => p.statusColor === "danger" || p.statusColor === "info").map((p, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 0", borderBottom: i === 0 ? `0.5px solid ${colors.neutral[200]}` : "none" }}>
                      <div style={{ width: 30, height: 20, borderRadius: 4, background: colors.info[50], color: colors.info[800], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 600 }}>{p.bed}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12, fontWeight: 500 }}>{p.name}</div>
                        <div style={{ fontSize: 10, color: colors.neutral[600] }}>{p.diagnosis}</div>
                      </div>
                      <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 10, fontWeight: 500, background: statusColorMap[p.statusColor].bg, color: statusColorMap[p.statusColor].text }}>{p.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Rx */}
              <div style={{ padding: "14px 14px 20px" }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Quick prescription</div>
                <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
                  {rxTemplates.slice(0, 4).map(t => (
                    <button key={t} onClick={() => setActiveRx(t)} style={{
                      padding: "6px 14px", borderRadius: 8, border: `0.5px solid ${activeRx === t ? colors.primary[400] : colors.neutral[200]}`, fontSize: 11, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
                      background: activeRx === t ? colors.primary[50] : "#fff",
                      color: activeRx === t ? colors.primary[600] : colors.neutral[600],
                    }}>{t}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom navigation — Figma: 56px height, 5 equal tabs */}
            <div style={{ display: "flex", justifyContent: "space-around", padding: "8px 0 12px", background: "#fff", borderTop: `0.5px solid ${colors.neutral[200]}` }}>
              {[
                { icon: "⊞", label: "Home" },
                { icon: "☰", label: "Queue" },
                { icon: "℞", label: "Rx" },
                { icon: "◈", label: "Chat" },
                { icon: "⋯", label: "More" },
              ].map(item => (
                <div key={item.label} onClick={() => setMobileTab(item.label)} style={{
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer",
                  color: mobileTab === item.label ? colors.primary[400] : colors.neutral[500],
                }}>
                  <div style={{ width: 22, height: 22, borderRadius: 5, background: mobileTab === item.label ? colors.primary[400] : colors.neutral[200], display: "flex", alignItems: "center", justifyContent: "center", color: mobileTab === item.label ? "#fff" : colors.neutral[600], fontSize: 11 }}>{item.icon}</div>
                  <span style={{ fontSize: 9, fontWeight: mobileTab === item.label ? 500 : 400 }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Figma specs footer */}
      <div style={{ marginTop: 16, padding: "12px 16px", background: colors.neutral[100], borderRadius: 10, fontSize: 11, color: colors.neutral[600], lineHeight: 1.6 }}>
        <span style={{ fontWeight: 500, color: colors.neutral[900] }}>Figma specs</span> — Desktop frame: 1440×900 · Mobile frame: 375×812 · Sidebar: 220px fixed · Grid: 4-col stats, 2-col content · Cards: #FFF bg, 0.5px border #E5E5E3, 12px radius · Stat cards: #F0F0EE bg, 10px radius · Primary: #1D9E75 · Font: Inter or SF Pro · Base size: 13px
      </div>
    </div>
  );
}
