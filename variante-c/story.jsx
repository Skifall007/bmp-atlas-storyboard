// Variante C — Storyboard cinéma
// Plein écran, scroll snap, transitions de couleur de fond.
// Une intro, puis 7 actes (un par groupe), chacun avec un titre énorme.
// L'utilisateur peut entrer dans un acte pour parcourir ses patterns scène par scène.

function StoryApp() {
  const [act, setAct] = React.useState(null); // null = home, or group id
  React.useEffect(() => {window.scrollTo({ top: 0 });}, [act]);
  return act === null ? <Home onEnter={(gid) => setAct(gid)} /> : <Act gid={act} onBack={() => setAct(null)} />;
}

function Home({ onEnter }) {
  const groups = window.GROUPS;
  const [scrollY, setScrollY] = React.useState(0);
  React.useEffect(() => {
    const onS = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onS, { passive: true });
    return () => window.removeEventListener("scroll", onS);
  }, []);

  return (
    <div className="story-home">
      {/* OPENING */}
      <section className="story-scene story-opening" data-bg="ink">
        <div className="story-letterbox-top" />
        <div className="story-letterbox-bottom" />
        <div className="story-meta-tl">
          <span className="story-time">00:00:00</span>
          <span className="story-mark">REC ●</span>
        </div>
        <div className="story-meta-tr">RATIO 21:9 — DCI 4K — 24 FPS</div>
        <div className="story-center">
          <div className="story-kicker">— Une présentation —</div>
          <h1 className="story-title-xl">
            <span className="block">Sept actes</span>
            <span className="block story-title-italic">pour comprendre</span>
            <span className="block">les Business Models.</span>
          </h1>
          <div className="story-subtitle">Atlas filmé des 48 modèles d'affaires contemporains</div>
        </div>
        <div className="story-meta-bl">
          <div className="story-caption">[ Défilez. Le film commence. ]</div>
        </div>
        <div className="story-scroll-cue">↓</div>
      </section>

      {/* TABLE OF ACTS */}
      <section className="story-scene" data-bg="cream">
        <div className="story-letterbox-top" />
        <div className="story-letterbox-bottom" style={{ height: "10px" }} />
        <div className="story-meta-tl"><span className="story-time">00:00:42</span></div>
        <div className="story-meta-tr">SOMMAIRE</div>
        <div className="story-toc">
          <div className="story-kicker dark">— Table des actes —</div>
          {groups.map((g, i) =>
          <button key={g.id} className="story-toc-row" onClick={() => onEnter(g.id)}>
              <span className="story-toc-num">{g.index}</span>
              <span className="story-toc-name">{g.name}</span>
              <span className="story-toc-q">{g.question}</span>
              <span className="story-toc-arrow">→</span>
            </button>
          )}
        </div>
      </section>

      {/* ACT TEASERS — one full-screen card per group */}
      {groups.map((g, i) => {
        const count = window.PATTERNS.filter((p) => p.group === g.id).length;
        const sample = window.PATTERNS.filter((p) => p.group === g.id).slice(0, 3);
        const isAccentBg = i % 2 === 1;
        return (
          <section key={g.id} className="story-scene" style={{ background: isAccentBg ? g.accent : "#0a0807" }} data-act={g.id}>
            <div className="story-letterbox-top" style={{ background: isAccentBg ? "rgba(0,0,0,0.92)" : "#000" }} />
            <div className="story-letterbox-bottom" style={{ background: isAccentBg ? "rgba(0,0,0,0.92)" : "#000" }} />
            <div className="story-meta-tl">
              <span className="story-time" style={{ color: isAccentBg ? "rgba(0,0,0,0.6)" : "" }}>00:0{i + 1}:00</span>
              <span className="story-mark" style={{ color: isAccentBg ? "rgba(0,0,0,0.85)" : "" }}>ACTE {g.index}</span>
            </div>
            <div className="story-meta-tr" style={{ color: isAccentBg ? "rgba(0,0,0,0.6)" : "" }}>{count} SCÈNES</div>

            <div className="story-act-content">
              <div className="story-act-num" style={{ color: isAccentBg ? "rgba(0,0,0,0.18)" : g.accent, opacity: isAccentBg ? 1 : 0.5 }}>
                {g.index}
              </div>
              <div className="story-act-body">
                <div className="story-kicker" style={{ color: isAccentBg ? "rgba(0,0,0,0.6)" : "" }}>— Acte {g.index} sur 7 —</div>
                <h2 className="story-title-xl" style={{ color: isAccentBg ? "#0a0807" : "#f5e9d0" }}>
                  {g.name}
                </h2>
                <p className="story-act-desc" style={{ color: isAccentBg ? "rgba(0,0,0,0.7)" : "rgba(231,220,203,0.7)" }}>
                  {g.description}
                </p>
                <div className="story-act-samples" style={{ borderColor: isAccentBg ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.15)" }}>
                  <div className="story-kicker" style={{ color: isAccentBg ? "rgba(0,0,0,0.5)" : "rgba(231,220,203,0.4)", marginBottom: 12 }}>Au programme</div>
                  <div className="story-samples-grid">
                    {sample.map((s) =>
                    <div key={s.id} className="story-sample" style={{ color: isAccentBg ? "#0a0807" : "#f5e9d0" }}>
                        <span style={{ opacity: 0.5 }}>·</span> {s.name}
                      </div>
                    )}
                    {count > 3 && <div className="story-sample" style={{ color: isAccentBg ? "rgba(0,0,0,0.5)" : "rgba(231,220,203,0.4)" }}>+ {count - 3} autres scènes</div>}
                  </div>
                </div>
                <button className="story-cta" onClick={() => onEnter(g.id)} style={{
                  background: isAccentBg ? "#0a0807" : g.accent,
                  color: isAccentBg ? g.accent : "#0a0807"
                }}>
                  Lancer l'acte {g.index} →
                </button>
              </div>
            </div>
          </section>);

      })}

      {/* CLOSING */}
      <section className="story-scene" data-bg="ink">
        <div className="story-letterbox-top" />
        <div className="story-letterbox-bottom" />
        <div className="story-meta-tl"><span className="story-time">00:08:00</span></div>
        <div className="story-meta-tr">FIN</div>
        <div className="story-center">
          <div className="story-kicker">— Fin de la première bobine —</div>
          <h2 className="story-title-xl">
            <span className="block">Quarante-huit</span>
            <span className="block story-title-italic">manières</span>
            <span className="block">de gagner sa vie.</span>
          </h2>
          <div className="story-subtitle">Sélectionnez un acte et entrez en scène.</div>
          <div className="story-act-buttons">
            {window.GROUPS.map((g) =>
            <button key={g.id} onClick={() => onEnter(g.id)} className="story-act-btn">
                <span style={{ color: g.accent }}>{g.index}</span> {g.short}
              </button>
            )}
          </div>
        </div>
        <div className="story-credits">
          <span>BMP ATLAS · MMXXVI</span>
        </div>
      </section>
    </div>);

}

function Act({ gid, onBack }) {
  const g = window.GROUPS.find((x) => x.id === gid);
  const items = window.PATTERNS.filter((p) => p.group === gid);
  const [scene, setScene] = React.useState(0);
  const total = items.length;
  const pattern = items[scene];

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onBack();
      if (e.key === "ArrowRight") setScene((s) => Math.min(total - 1, s + 1));
      if (e.key === "ArrowLeft") setScene((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack, total]);

  return (
    <div className="story-act-fullscreen" style={{ background: "#0a0807" }}>
      <div className="story-letterbox-top" />
      <div className="story-letterbox-bottom" />

      <div className="story-meta-tl">
        <button onClick={onBack} className="story-back">← Sortir de l'acte</button>
      </div>
      <div className="story-meta-tr" style={{ color: g.accent }}>
        ACTE {g.index} · {g.short.toUpperCase()} — SCÈNE {String(scene + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
      </div>

      {/* Big numeral background */}
      <div className="story-big-numeral" style={{ color: g.accent }}>{String(scene + 1).padStart(2, '0')}</div>

      {/* Scene content */}
      <div key={scene} className="story-scene-body">
        <div className="story-kicker" style={{ color: g.accent }}>— Scène {String(scene + 1).padStart(2, '0')} —</div>
        <h1 className="story-scene-title">
          <span className="story-title-italic">«</span> {pattern.name} <span className="story-title-italic">»</span>
        </h1>
        <div className="story-scene-tagline">{pattern.tagline}</div>

        <div className="story-scene-grid">
          <div className="story-scene-col">
            <div className="story-col-label" style={{ color: g.accent }}>— Mécanisme</div>
            <p className="story-scene-text">{pattern.how}</p>
          </div>
          <div className="story-scene-col">
            <div className="story-col-label" style={{ color: g.accent }}>— Mise en scène</div>
            <p className="story-scene-text">{pattern.example}</p>
            <div className="story-companies">
              {pattern.companies.map((c) => <span key={c} className="story-company-chip">{c}</span>)}
            </div>
          </div>
        </div>

        <div className="story-scene-grid story-scene-grid-pc">
          <div className="story-scene-col">
            <div className="story-col-label story-col-pro">— Sur le devant</div>
            <ul className="story-list">
              {pattern.pros.map((it, i) => <li key={i}>{it}</li>)}
            </ul>
          </div>
          <div className="story-scene-col">
            <div className="story-col-label story-col-con">— En coulisses</div>
            <ul className="story-list">
              {pattern.cons.map((it, i) => <li key={i}>{it}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Nav arrows */}
      <button
        className="story-nav-arrow story-nav-left"
        onClick={() => setScene((s) => Math.max(0, s - 1))}
        disabled={scene === 0}
        style={{ color: g.accent }}>
        ←</button>
      <button
        className="story-nav-arrow story-nav-right"
        onClick={() => setScene((s) => Math.min(total - 1, s + 1))}
        disabled={scene === total - 1}
        style={{ color: g.accent }}>
        →</button>

      {/* Bottom timeline */}
      <div className="story-timeline">
        {items.map((p, i) =>
        <button
          key={p.id}
          className={`story-timeline-dot ${i === scene ? "active" : ""}`}
          onClick={() => setScene(i)}
          style={{ background: i === scene ? g.accent : "" }}
          title={p.name} />

        )}
      </div>
    </div>);

}

window.StoryApp = StoryApp;
const sRoot = ReactDOM.createRoot(document.getElementById("root"));
sRoot.render(<StoryApp />);