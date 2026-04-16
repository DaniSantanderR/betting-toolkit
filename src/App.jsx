import { useState, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;600&display=swap');`;

const S = {
  root: {
    fontFamily: "'IBM Plex Mono', monospace",
    background: "#0a0a0a",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "32px 16px",
    color: "#e8e8e8",
  },
  card: { width: "100%", maxWidth: 520 },
  title: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 48,
    letterSpacing: 4,
    color: "#fff",
    lineHeight: 1,
    margin: 0,
  },
  subtitle: { fontSize: 11, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginTop: 6 },
  divider: { height: 1, background: "linear-gradient(90deg, #c8f33a, transparent)", margin: "20px 0 24px" },
  thinDivider: { height: 1, background: "#1a1a1a", margin: "20px 0" },
  label: { fontSize: 10, letterSpacing: 2, color: "#666", textTransform: "uppercase", marginBottom: 6, display: "block" },
  tabRow: { display: "flex", gap: 0, marginBottom: 28, border: "1px solid #222" },
  tab: (active) => ({
    flex: 1,
    padding: "10px 0",
    background: active ? "#c8f33a" : "none",
    border: "none",
    color: active ? "#0a0a0a" : "#555",
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 16,
    letterSpacing: 2,
    cursor: "pointer",
    transition: "all 0.2s",
  }),
  subTabRow: { display: "flex", gap: 8, marginBottom: 22 },
  subTab: (active) => ({
    padding: "6px 14px",
    background: active ? "#1e2e00" : "none",
    border: `1px solid ${active ? "#c8f33a" : "#222"}`,
    color: active ? "#c8f33a" : "#444",
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11,
    letterSpacing: 1,
    cursor: "pointer",
    transition: "all 0.2s",
    textTransform: "uppercase",
  }),
  row: { display: "flex", gap: 8, marginBottom: 8, alignItems: "center" },
  inputBox: {
    background: "#111",
    border: "1px solid #222",
    padding: "10px 12px",
    color: "#fff",
    fontSize: 14,
    fontFamily: "'IBM Plex Mono', monospace",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  },
  stakeBox: {
    display: "flex", alignItems: "center", gap: 10, marginBottom: 16,
    background: "#111", border: "1px solid #222", padding: "10px 14px",
  },
  stakeSymbol: { color: "#c8f33a", fontSize: 18, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2 },
  stakeInput: {
    background: "none", border: "none", outline: "none",
    color: "#fff", fontSize: 22, fontFamily: "'IBM Plex Mono', monospace",
    fontWeight: 600, width: "100%",
  },
  removeBtn: {
    background: "none", border: "1px solid #222", color: "#444",
    cursor: "pointer", fontSize: 16, width: 36, height: 36,
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  addBtn: {
    marginTop: 8, background: "none", border: "1px dashed #333", color: "#555",
    padding: "8px 16px", cursor: "pointer", fontSize: 11, letterSpacing: 2,
    textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace", width: "100%",
  },
  resultBox: (good) => ({
    marginTop: 20, padding: 20,
    border: `1px solid ${good ? "#c8f33a" : "#2a1a1a"}`,
    background: good ? "#0c1100" : "#0f0808",
    position: "relative", overflow: "hidden",
  }),
  resultTitle: (good) => ({
    fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 3,
    color: good ? "#c8f33a" : "#ff4040", marginBottom: 14,
  }),
  stat: {
    display: "flex", justifyContent: "space-between",
    fontSize: 12, marginBottom: 7, color: "#777",
  },
  statVal: { color: "#ddd", fontWeight: 600 },
  badge: (color) => ({
    display: "inline-block", background: color || "#c8f33a", color: "#0a0a0a",
    fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 2, padding: "3px 10px",
  }),
  betRow: { marginTop: 12, paddingTop: 12, borderTop: "1px solid #1a1a1a" },
  betLabel: { fontSize: 11, color: "#555", letterSpacing: 1, textTransform: "uppercase" },
  betAmt: { fontSize: 16, color: "#c8f33a", fontWeight: 600 },
  corner: {
    position: "absolute", top: 0, right: 0, width: 0, height: 0,
    borderTop: "26px solid #c8f33a", borderLeft: "26px solid transparent",
  },
  infoBox: {
    background: "#111", border: "1px solid #1e1e1e", padding: "12px 14px",
    fontSize: 11, color: "#555", lineHeight: 1.7, marginBottom: 20,
  },
};

// ─── SUREBET CALCULATOR ──────────────────────────────────────────────────────
function SurebetCalc({ stake, setStake, outcomes, setOutcomes }) {
  const [result, setResult] = useState(null);

  const addOutcome = () => {
    if (outcomes.length < 5)
      setOutcomes([...outcomes, { id: Date.now(), label: "Empate", odds: "" }]);
  };
  const removeOutcome = (id) => {
    if (outcomes.length > 2) setOutcomes(outcomes.filter((o) => o.id !== id));
  };

  useEffect(() => {
    const st = parseFloat(stake);
    const vals = outcomes.map((o) => parseFloat(o.odds));
    if (!st || st <= 0 || vals.some((v) => !v || v <= 1)) { setResult(null); return; }
    const impliedSum = vals.reduce((s, v) => s + 1 / v, 0);
    const isSure = impliedSum < 1;
    const bets = outcomes.map((o) => {
      const odd = parseFloat(o.odds);
      const betAmount = st / (impliedSum * odd);
      return { ...o, betAmount: betAmount.toFixed(2), payout: (betAmount * odd).toFixed(2) };
    });
    setResult({ isSure, impliedSum, profit: isSure ? ((1 / impliedSum - 1) * st).toFixed(2) : null, bets });
  }, [outcomes, stake]);

  return (
    <div>
      <span style={S.label}>Capital total</span>
      <div style={S.stakeBox}>
        <span style={S.stakeSymbol}>$</span>
        <input type="number" value={stake} min={1} style={S.stakeInput}
          onChange={(e) => setStake(e.target.value)} />
      </div>

      <span style={S.label}>Resultados y cuotas</span>
      {outcomes.map((o, i) => (
        <div key={o.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8, marginBottom: 8 }}>
          <input style={S.inputBox} placeholder={`Resultado ${i + 1}`} value={o.label}
            onChange={(e) => setOutcomes(outcomes.map((x) => x.id === o.id ? { ...x, label: e.target.value } : x))} />
          <input style={S.inputBox} placeholder="Cuota (ej: 2.10)" type="number" step="0.01" value={o.odds}
            onChange={(e) => setOutcomes(outcomes.map((x) => x.id === o.id ? { ...x, odds: e.target.value } : x))} />
          <button style={S.removeBtn} onClick={() => removeOutcome(o.id)}>×</button>
        </div>
      ))}
      {outcomes.length < 5 && <button style={S.addBtn} onClick={addOutcome}>+ Añadir resultado</button>}

      {result && (
        <div style={S.resultBox(result.isSure)}>
          {result.isSure && <div style={S.corner} />}
          <div style={S.resultTitle(result.isSure)}>
            {result.isSure ? "✓ SUREBET DETECTADA" : "✗ NO ES SUREBET"}
          </div>
          <div style={S.stat}><span>Margen implícito</span><span style={S.statVal}>{(result.impliedSum * 100).toFixed(2)}%</span></div>
          <div style={S.stat}>
            <span>Margen bookmaker</span>
            <span style={{ ...S.statVal, color: result.isSure ? "#c8f33a" : "#ff4040" }}>
              {((result.impliedSum - 1) * 100).toFixed(2)}%
            </span>
          </div>
          {result.isSure && (
            <div style={S.stat}>
              <span>Ganancia garantizada</span>
              <span style={S.badge()}>+${result.profit}</span>
            </div>
          )}
          <div style={{ marginTop: 14 }}>
            <span style={{ ...S.label, marginBottom: 6 }}>Distribución</span>
            {result.bets.map((b) => (
              <div key={b.id} style={S.betRow}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div><div style={S.betLabel}>{b.label}</div><div style={S.betAmt}>${b.betAmount}</div></div>
                  <div style={{ textAlign: "right" }}><div style={S.betLabel}>retorno</div><div style={{ ...S.betAmt, color: "#888" }}>${b.payout}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── EXCHANGE CALCULATOR ─────────────────────────────────────────────────────
function ExchangeCalc({ mode, setMode, backOdds, setBackOdds, layOdds, setLayOdds, commission, setCommission, exStake, setExStake }) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const bo = parseFloat(backOdds);
    const lo = parseFloat(layOdds);
    const comm = parseFloat(commission) / 100;
    const st = parseFloat(exStake);

    if (!bo || !lo || !st || bo <= 1 || lo <= 1) { setResult(null); return; }

    if (mode === "normal") {
      // Lay stake = back stake * back odds / (lay odds - commission)
      const layStake = (st * bo) / (lo - comm);
      const layLiability = layStake * (lo - 1);

      // Back wins: back profit - lay loss
      const backWins = (st * (bo - 1)) - layLiability;
      // Back loses: lay wins - back stake loss  => layStake * (1 - comm) - st
      const backLoses = layStake * (1 - comm) - st;

      const isMatched = Math.abs(backWins - backLoses) < 0.05;
      const profit = (backWins + backLoses) / 2;

      setResult({ mode, layStake: layStake.toFixed(2), layLiability: layLiability.toFixed(2), backWins: backWins.toFixed(2), backLoses: backLoses.toFixed(2), isMatched, profit: profit.toFixed(2) });
    } else {
      // Freebet SNR: lay stake = freebet * (back odds - 1) / (lay odds - comm)
      const layStake = (st * (bo - 1)) / (lo - comm);
      const layLiability = layStake * (lo - 1);

      // Back wins: freebet profit (no stake return) - lay liability
      const backWins = st * (bo - 1) - layLiability;
      // Back loses: lay wins (commission already deducted)
      const backLoses = layStake * (1 - comm);

      const efficiency = ((backWins / st) * 100).toFixed(1);
      setResult({ mode, layStake: layStake.toFixed(2), layLiability: layLiability.toFixed(2), backWins: backWins.toFixed(2), backLoses: backLoses.toFixed(2), efficiency });
    }
  }, [backOdds, layOdds, commission, exStake, mode]);

  return (
    <div>
      <div style={S.subTabRow}>
        <button style={S.subTab(mode === "normal")} onClick={() => setMode("normal")}>Apuesta normal</button>
        <button style={S.subTab(mode === "freebet")} onClick={() => setMode("freebet")}>Freebet (SNR)</button>
      </div>

      {mode === "normal" ? (
        <div style={S.infoBox}>
          Introduce las cuotas de tu apuesta Back (bookmaker) y la cuota Lay (exchange) para calcular el lay stake exacto y emparejar la ganancia en ambos escenarios.
        </div>
      ) : (
        <div style={S.infoBox}>
          Freebet SNR (Stake Not Returned): el stake de la freebet no se devuelve si gana. Calcula el lay stake para maximizar la conversión a dinero real.
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
        <div>
          <span style={S.label}>{mode === "freebet" ? "Valor freebet" : "Stake back"} ($)</span>
          <input style={S.inputBox} type="number" value={exStake} min={1} step="1"
            onChange={(e) => setExStake(e.target.value)} placeholder="100" />
        </div>
        <div>
          <span style={S.label}>Comisión exchange (%)</span>
          <input style={S.inputBox} type="number" value={commission} min={0} max={20} step="0.5"
            onChange={(e) => setCommission(e.target.value)} placeholder="5" />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
        <div>
          <span style={S.label}>Cuota Back</span>
          <input style={S.inputBox} type="number" value={backOdds} step="0.01"
            onChange={(e) => setBackOdds(e.target.value)} placeholder="2.50" />
        </div>
        <div>
          <span style={S.label}>Cuota Lay (exchange)</span>
          <input style={S.inputBox} type="number" value={layOdds} step="0.01"
            onChange={(e) => setLayOdds(e.target.value)} placeholder="2.60" />
        </div>
      </div>

      {result && (
        <div style={S.resultBox(true)}>
          <div style={S.corner} />
          <div style={S.resultTitle(true)}>
            {result.mode === "freebet" ? "CONVERSIÓN FREEBET" : "APUESTA EMPAREJADA"}
          </div>

          <div style={S.stat}>
            <span>Lay stake a colocar</span>
            <span style={S.badge()}>$ {result.layStake}</span>
          </div>
          <div style={S.stat}>
            <span>Responsabilidad (liability)</span>
            <span style={{ ...S.statVal, color: "#ff7a7a" }}>$ {result.layLiability}</span>
          </div>

          <div style={S.thinDivider} />

          <div style={S.stat}>
            <span>Si Back gana</span>
            <span style={{ ...S.statVal, color: parseFloat(result.backWins) >= 0 ? "#c8f33a" : "#ff7a7a" }}>
              {parseFloat(result.backWins) >= 0 ? "+" : ""}$ {result.backWins}
            </span>
          </div>
          <div style={S.stat}>
            <span>Si Back pierde (lay gana)</span>
            <span style={{ ...S.statVal, color: parseFloat(result.backLoses) >= 0 ? "#c8f33a" : "#ff7a7a" }}>
              {parseFloat(result.backLoses) >= 0 ? "+" : ""}$ {result.backLoses}
            </span>
          </div>

          {result.mode === "normal" && (
            <div style={S.stat}>
              <span>Pérdida por diferencial</span>
              <span style={{ ...S.statVal, color: "#ff7a7a" }}>$ {result.profit}</span>
            </div>
          )}

          {result.mode === "freebet" && (
            <>
              <div style={S.thinDivider} />
              <div style={S.stat}>
                <span>Eficiencia de conversión</span>
                <span style={S.badge("#7adfff")}>{result.efficiency}%</span>
              </div>
              <div style={{ fontSize: 10, color: "#444", marginTop: 8 }}>
                * Una eficiencia entre 70–85% es habitual. Más alta = mejores cuotas.
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function BettingToolkit() {
  const [tab, setTab] = useState("surebet");

  // Surebet state
  const [sbStake, setSbStake] = useState("100");
  const [outcomes, setOutcomes] = useState([
    { id: 1, label: "Casa", odds: "" },
    { id: 2, label: "Visitante", odds: "" },
  ]);

  // Exchange state
  const [exMode, setExMode] = useState("normal");
  const [backOdds, setBackOdds] = useState("");
  const [layOdds, setLayOdds] = useState("");
  const [commission, setCommission] = useState(3);
  const [exStake, setExStake] = useState("100");

  return (
    <>
      <style>{FONTS}</style>
      <div style={S.root}>
        <div style={S.card}>
          <div style={{ marginBottom: 6 }}>
            <h1 style={S.title}>BETTING TOOLKIT</h1>
            <p style={S.subtitle}>Calculadoras para value betting profesional</p>
          </div>
          <div style={S.divider} />

          <div style={S.tabRow}>
            <button style={S.tab(tab === "surebet")} onClick={() => setTab("surebet")}>
              SUREBET
            </button>
            <button style={S.tab(tab === "exchange")} onClick={() => setTab("exchange")}>
              EXCHANGE
            </button>
          </div>

          {tab === "surebet"
            ? <SurebetCalc stake={sbStake} setStake={setSbStake} outcomes={outcomes} setOutcomes={setOutcomes} />
            : <ExchangeCalc mode={exMode} setMode={setExMode} backOdds={backOdds} setBackOdds={setBackOdds} layOdds={layOdds} setLayOdds={setLayOdds} commission={commission} setCommission={setCommission} exStake={exStake} setExStake={setExStake} />
          }
        </div>
      </div>
    </>
  );
}