import React, { useEffect, useMemo, useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Brain, Code2, Compass, HelpCircle,
  Lightbulb, Search, Send,
  Sparkles, X, ChevronRight, ChevronLeft, BookOpen, Target,
  FileText, Layers, ArrowRight, Zap, Quote, Volume2, VolumeX,
  Circle, ListOrdered
} from 'lucide-react';
import './styles.css';

const API_URL = import.meta.env.VITE_API_URL || '/api';
const DIRECT_API = 'http://localhost:5001/api';

// --- Voice System ---
let voicesLoaded = false;

function ensureVoices() {
  if (voicesLoaded) return;
  window.speechSynthesis?.getVoices();
  window.speechSynthesis?.addEventListener('voiceschanged', () => { voicesLoaded = true; }, { once: true });
  setTimeout(() => { voicesLoaded = true; }, 500);
}

function playPrakashClip(clip) {
  try { const a = new Audio(`/audio/prakash_${clip}.mp3`); a.volume = 0.8; a.play().catch(() => {}); } catch {}
}

function speak(text, { onEnd, clip } = {}) {
  if (clip) { playPrakashClip(clip); return; }
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/["""''`]/g, '').trim();
  if (!clean) return;
  const u = new SpeechSynthesisUtterance(clean);
  u.rate = 0.9; u.pitch = 1.02;
  const v = window.speechSynthesis.getVoices();
  const p = v.find(v => v.lang.startsWith('en') && (v.name.includes('India') || v.name.includes('Indian') || v.name.includes('Google UK') || v.name.includes('Samantha')));
  if (p) u.voice = p;
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
}

function playWelcome() {
  playPrakashClip('greeting');
  setTimeout(() => speak("Welcome to PyBe. Let's begin your Python journey by understanding why every algorithm exists."), 2000);
}

// --- Prakash Sir's mentoring voice text ---
const HELP = {
  brand: { title: "Welcome to PyBe — Learning by Doing", icon: Brain, message: `"You see, the beautiful thing about learning Python is that every algorithm you'll ever write started with someone facing a real situation. PyBe is not about memorizing syntax — it's about understanding why each concept was born. Let me walk you through this journey."` },
  search: { title: "Finding Your Scenario", icon: Search, message: `"When we want to learn something new, the first question is always — where do I begin? The search bar helps you find the right scenario based on what you want to explore."` },
  scenarios: { title: "Real Situations, Real Code", icon: FileText, message: `"Each scenario you see here is not just an exercise — it's a situation from everyday life. Someone, somewhere, faced this exact problem and created an algorithm to solve it."` },
  origin: { title: "The 'Why' Behind Every Algorithm", icon: BookOpen, message: `"This is where the magic begins. Before we write a single line of code, we ask: why does this concept exist? When you understand the why, the how becomes effortless."` },
  learning: { title: "Your Reasoning → Python Code", icon: Compass, message: `"Share your reasoning — how would you solve this problem? The prompt is like asking a mentor for guidance. The reflection is where true learning happens."` },
  evolve: { title: "Evolve Into Python", icon: Zap, message: `"When you click this button, your natural reasoning evolves into Python code. Programming is not about typing — it's about transforming thought into structure."` },
  result: { title: "From Your Need to Python", icon: Sparkles, message: `"Look at what emerged from your thinking! The abstraction map shows how your reasoning connects to Python. Each session moves you forward on this evolutionary path."` },
};

const TOUR_STEPS = ['brand', 'search', 'scenarios', 'origin', 'learning', 'evolve', 'result'];

async function api(path, options) {
  try {
    const r = await fetch(`${API_URL}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
    if (!r.ok) throw new Error(await r.text());
    return r.json();
  } catch {
    const r = await fetch(`${DIRECT_API}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
    if (!r.ok) throw new Error(await r.text());
    return r.json();
  }
}

function GuidedTour({ step, onNext, onPrev, onClose, isFirst, isLast }) {
  const h = HELP[TOUR_STEPS[step]];
  const spoken = useRef(false);
  useEffect(() => {
    if (h && !spoken.current) { spoken.current = true; speak(h.title + '. ' + h.message.replace(/["""]/g, '')); }
  }, [step]);
  if (!h) return null;
  const Icon = h.icon;
  return (
    <div className="tour-overlay" onClick={onClose}>
      <div className="tour-card" onClick={e => e.stopPropagation()}>
        <button className="tour-close" onClick={onClose}><X size={20} /></button>
        <div className="tour-icon"><Icon size={28} /></div>
        <h3>{h.title}</h3>
        <p>{h.message}</p>
        <button className="tour-speaker" onClick={() => speak(h.title + '. ' + h.message.replace(/["""]/g, ''))}>
          <Quote size={14} /> Play Prakash Sir
        </button>
        <div className="tour-footer">
          <div className="tour-dots">{TOUR_STEPS.map((_, i) => <span key={i} className={i === step ? 'dot active' : 'dot'} />)}</div>
          <div className="tour-nav">
            {!isFirst && <button className="tour-btn" onClick={onPrev}><ChevronLeft size={18} /> Back</button>}
            {!isLast && <button className="tour-btn primary" onClick={onNext}>Next <ChevronRight size={18} /></button>}
            {isLast && <button className="tour-btn primary" onClick={onClose}>Start Learning <ArrowRight size={18} /></button>}
          </div>
        </div>
      </div>
    </div>
  );
}

function HelpTip({ helpKey }) {
  const [open, setOpen] = useState(false);
  const spoke = useRef(false);
  const h = HELP[helpKey];
  if (!h) return null;
  const Icon = h.icon;
  return (
    <div className="help-tip-wrap">
      <button className="help-tip-btn" onClick={() => setOpen(!open)}
        onMouseEnter={() => { setOpen(true); if (!spoke.current) { spoke.current = true; speak(h.title + '. ' + h.message.replace(/["""]/g, '')); } }}
        onMouseLeave={() => setOpen(false)}>
        <HelpCircle size={16} />
      </button>
      {open && (
        <div className="help-tip-popup" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
          <div className="help-tip-header"><Icon size={16} /> {h.title}</div>
          <p>{h.message}</p>
        </div>
      )}
    </div>
  );
}

function WelcomeOverlay({ phases, onStartLearning, onStartTour }) {
  const spoken = useRef(false);
  useEffect(() => {
    if (!spoken.current) {
      spoken.current = true;
      setTimeout(() => playPrakashClip('greeting'), 600);
      setTimeout(() => speak("Welcome to PyBe. This is not like other Python courses. Every algorithm you will learn was born from someone's real need. Let me show you how."), 2200);
    }
  }, []);
  return (
    <div className="welcome-overlay">
      <div className="welcome-card">
        <Brain size={48} />
        <h1>Welcome to <strong>PyBe</strong></h1>
        <p className="welcome-tagline">Past → Future: Python by Doing</p>
        <p className="welcome-desc">
          This is not another course that teaches you syntax and asks you to memorize.
          PyBe starts with <strong>real human situations</strong> — the very needs that led someone to
          create an algorithm. You trace that path from the <strong>original need</strong>
          {" "}to the <strong>Python code</strong> that solves it today.
        </p>
        <p className="welcome-path-note">
          <ListOrdered size={14} /> Follow the <strong>{phases.length}-phase learning path</strong> — each topic builds on the last, from first variables to real programs.
        </p>
        <div className="welcome-steps">
          <div className="welcome-step"><span>①</span> Pick a real situation</div>
          <div className="welcome-step"><span>②</span> Understand why it exists</div>
          <div className="welcome-step"><span>③</span> Share your reasoning</div>
          <div className="welcome-step"><span>④</span> Evolve into Python</div>
        </div>
        <p className="welcome-voice-note"><Quote size={12} /> Prakash Sir is speaking to you now via his actual voice from the FDP talk</p>
        <div className="welcome-actions">
          <button className="welcome-btn primary" onClick={onStartLearning}><ArrowRight size={18} /> Start Learning</button>
          <button className="welcome-btn" onClick={onStartTour}><BookOpen size={18} /> Take the Guided Tour</button>
        </div>
      </div>
    </div>
  );
}

// ── Learning Path Panel ──
function LearningPathPanel({ phases, scenarios, currentId, onSelect }) {
  return (
    <div className="path-panel">
      <div className="path-header">
        <ListOrdered size={18} />
        <div>
          <strong>Learning Path</strong>
          <span>{scenarios.length} topics</span>
        </div>
      </div>
      {phases.map(ph => {
        const phaseScenarios = scenarios.filter(s => s.phase === ph.id);
        return (
          <div key={ph.id} className="path-phase">
            <div className="path-phase-header">
              <span className="path-phase-num">{ph.id}</span>
              <div>
                <strong>{ph.title}</strong>
                <small>{phaseScenarios.length} topics</small>
              </div>
            </div>
            <div className="path-phase-items">
              {phaseScenarios.map(s => {
                const isCurrent = s._id === currentId;
                return (
                  <button key={s._id} className={`path-item ${isCurrent ? 'current' : ''}`}
                    onClick={() => onSelect(s)}>
                    <span className="path-order">{s.order}</span>
                    <Circle size={14} className="path-circle" />
                    <span className="path-title">{s.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function App() {
  const [scenarios, setScenarios] = useState([]);
  const [selected, setSelected] = useState(null);
  const [phases, setPhases] = useState([]);
  const [filters, setFilters] = useState({ q: '', difficulty: '', concept: '' });
  const [form, setForm] = useState({ learnerName: 'Guest learner', reasoning: '', promptText: '', reflection: '' });
  const [activeResult, setActiveResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showPath, setShowPath] = useState(true);
  const welcomed = useRef(false);

  const concepts = useMemo(() => [...new Set(scenarios.flatMap(s => s.concepts || []))].sort(), [scenarios]);

  const orderedScenarios = useMemo(() => [...scenarios].sort((a, b) => (a.order || 999) - (b.order || 999)), [scenarios]);

  const currentIndex = useMemo(() => orderedScenarios.findIndex(s => s._id === selected?._id), [orderedScenarios, selected]);
  const prevScenario = currentIndex > 0 ? orderedScenarios[currentIndex - 1] : null;
  const nextScenario = currentIndex < orderedScenarios.length - 1 ? orderedScenarios[currentIndex + 1] : null;

  useEffect(() => { ensureVoices(); }, []);

  useEffect(() => {
    if (!loading) {
      const already = localStorage.getItem('pybe_welcomed');
      if (!already) {
        setShowWelcome(true);
      } else if (!welcomed.current && voiceOn) {
        welcomed.current = true;
        setTimeout(playWelcome, 500);
      }
    }
  }, [loading, voiceOn]);

  async function refresh() {
    const params = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
    const [sd, ph] = await Promise.all([
      api(`/scenarios?${params}`), api('/phases')
    ]);
    setScenarios(sd);
    setPhases(ph);
    setSelected(cur => cur || sd[0] || null);
    setLoading(false);
  }

  useEffect(() => {
    refresh().catch(err => { console.error('Refresh failed:', err); setLoading(false); });
  }, [filters.q, filters.difficulty, filters.concept]);

  useEffect(() => {
    if (selected?.whyThisExists && voiceOn && !tourOpen) {
      speak('Why this algorithm exists: ' + selected.whyThisExists);
    }
  }, [selected?._id, voiceOn, tourOpen]);

  async function submitSession(e) {
    e.preventDefault();
    if (!selected || !form.reasoning.trim()) return;
    setSubmitting(true);
    setAnimating(true);
    if (voiceOn) speak("Evolving your thinking into Python code now.");
    try {
      const result = await api('/sessions', {
        method: 'POST',
        body: JSON.stringify({ ...form, scenarioId: selected._id })
      });
      setTimeout(() => {
        setActiveResult(result);
        setAnimating(false);
        if (voiceOn) speak(`Your prompt scored ${result.promptScore} out of 100. ${result.codeExplanation.substring(0, 120)}`);
      }, 600);
      setForm({ ...form, reasoning: '', promptText: '', reflection: '' });
      await refresh();
    } finally {
      setTimeout(() => setSubmitting(false), 800);
    }
  }

  function startTour() {
    setTourStep(0);
    setTourOpen(true);
    if (voiceOn) { playPrakashClip('greeting'); setTimeout(() => speak("Let me walk you through PyBe."), 2500); }
  }

  function handleSelect(s) {
    setSelected(s);
    setActiveResult(null);
    if (voiceOn && s.whyThisExists && !tourOpen) speak(s.whyThisExists);
  }

  function goPrev() { if (prevScenario) handleSelect(prevScenario); }
  function goNext() { if (nextScenario) handleSelect(nextScenario); }

  const currentPhase = phases.find(p => p.id === selected?.phase);

  if (loading) return <main className="loading">Loading PyBe...</main>;

  return (
    <>
      {showWelcome && (
        <WelcomeOverlay
          phases={phases}
          onStartLearning={() => { localStorage.setItem('pybe_welcomed', '1'); setShowWelcome(false); welcomed.current = true; }}
          onStartTour={() => { localStorage.setItem('pybe_welcomed', '1'); setShowWelcome(false); welcomed.current = true; setTimeout(() => { setTourStep(0); setTourOpen(true); }, 300); }}
        />
      )}
      <main className="app-shell">
      {tourOpen && (
        <GuidedTour
          step={tourStep}
          isFirst={tourStep === 0}
          isLast={tourStep === TOUR_STEPS.length - 1}
          onNext={() => setTourStep(s => Math.min(s + 1, TOUR_STEPS.length - 1))}
          onPrev={() => setTourStep(s => Math.max(s - 1, 0))}
          onClose={() => setTourOpen(false)}
        />
      )}

      <button className="help-launcher" onClick={startTour} title="Guided tour with Prakash Sir">
        <HelpCircle size={20} /> <Quote size={14} />
      </button>
      <button className="voice-toggle" onClick={() => setVoiceOn(!voiceOn)} title={voiceOn ? 'Mute voice' : 'Enable voice'}>
        {voiceOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>

      <aside className="sidebar">
        <div className="brand">
          <Brain size={30} />
          <div>
            <strong>PyBe</strong>
            <span>Past → Future: Python by Doing</span>
          </div>
        </div>
        <HelpTip helpKey="search" />
        <label className="search">
          <Search size={18} />
          <input value={filters.q} onChange={e => setFilters({ ...filters, q: e.target.value })} placeholder="Search scenarios" />
        </label>
        <HelpTip helpKey="scenarios" />
        <select value={filters.difficulty} onChange={e => setFilters({ ...filters, difficulty: e.target.value })}>
          <option value="">All levels</option>
          <option>Beginner</option><option>Explorer</option><option>Builder</option>
        </select>
        <select value={filters.concept} onChange={e => setFilters({ ...filters, concept: e.target.value })}>
          <option value="">All concepts</option>
          {concepts.map(c => <option key={c}>{c}</option>)}
        </select>
        <LearningPathPanel
          phases={phases}
          scenarios={orderedScenarios}
          currentId={selected?._id}
          onSelect={handleSelect}
        />
      </aside>

      <section className="workspace">
        <header className="hero">
          <div>
            <p>From the first need to the future algorithm</p>
            <h1>Understand why every Python concept was born.</h1>
            <button className="hero-tour-btn" onClick={startTour}>
              <BookOpen size={16} /> Guided tour with Prakash Sir
            </button>
          </div>
        </header>

        {/* Phase breadcrumb + path navigation */}
        {currentPhase && (
          <div className="path-nav">
            <div className="path-nav-context">
              <span className="path-nav-phase">Phase {selected?.phase} of {phases.length}</span>
              <strong>{currentPhase.title}</strong>
              <span className="path-nav-desc">{currentPhase.desc}</span>
            </div>
            <div className="path-nav-buttons">
              {prevScenario && (
                <button className="path-nav-btn" onClick={goPrev}>
                  <ChevronLeft size={16} /> {prevScenario.title}
                </button>
              )}
              <span className="path-nav-counter">{selected?.order || '?'}/{orderedScenarios.length}</span>
              {nextScenario && (
                <button className="path-nav-btn primary" onClick={goNext}>
                  {nextScenario.title} <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        )}

        <div className="main-grid">
          <section className="panel learning-panel">
            <div className="section-title">
              <Compass size={20} />
              <h2>{selected?.title}</h2>
              <HelpTip helpKey="origin" />
            </div>
            {selected?.whyThisExists && (
              <div className="origin-story" onClick={() => voiceOn && speak(selected.whyThisExists)}>
                <span><BookOpen size={14} /> Why this algorithm exists — <em>tap to hear Prakash Sir</em></span>
                <p>{selected.whyThisExists}</p>
              </div>
            )}
            <p className="context">{selected?.context}</p>
            <div className="objective-row">
              {selected?.objectives.map(item => <span key={item}>{item}</span>)}
            </div>
            <HelpTip helpKey="learning" />
            <form onSubmit={submitSession} className="learning-form">
              <label>
                Your reasoning (trace the need → solution path)
                <textarea required value={form.reasoning}
                  onChange={e => setForm({ ...form, reasoning: e.target.value })}
                  placeholder={`${selected?.prompt} (What's the initial need? How does it evolve into code?)`} />
              </label>
              <label>
                Your prompt (how would you ask for help?)
                <textarea value={form.promptText}
                  onChange={e => setForm({ ...form, promptText: e.target.value })}
                  placeholder="Walk me from my initial thinking to the Python code..." />
              </label>
              <label>
                Reflection
                <textarea value={form.reflection}
                  onChange={e => setForm({ ...form, reflection: e.target.value })}
                  placeholder="How does this connect to the bigger picture?" />
              </label>
              <HelpTip helpKey="evolve" />
              <button className="primary" disabled={submitting || !form.reasoning.trim()}>
                <Send size={18} />
                {submitting ? 'Evolving...' : animating ? 'Done!' : 'Evolve Into Python'}
              </button>
            </form>
            {animating && (
              <div className="evolution-animation">
                <div className="evolution-track">
                  <span className="evo-step active">Your Need</span>
                  <Zap size={14} className="evo-arrow" />
                  <span className={`evo-step ${!submitting ? 'active' : ''}`}>Reasoning</span>
                  <Zap size={14} className="evo-arrow" />
                  <span className={`evo-step ${!submitting ? 'active' : ''}`}>Abstraction</span>
                  <Zap size={14} className="evo-arrow" />
                  <span className={`evo-step ${!submitting ? 'active' : ''}`}>Python Code</span>
                </div>
                <p className="evo-label">Your thinking is evolving into a future algorithm...</p>
              </div>
            )}
          </section>

          <section className="panel result-panel">
            <div className="section-title">
              <Sparkles size={20} />
              <h2>From Your Need to Python</h2>
              <HelpTip helpKey="result" />
            </div>
            {!activeResult ? <EmptyResult /> : <Result result={activeResult} voiceOn={voiceOn} speak={speak} />}
          </section>
        </div>

      </section>
    </main>
    </>
  );
}

function EmptyResult() {
  return (
    <div className="empty">
      <Lightbulb size={38} />
      <p>Share your reasoning and trace your thinking from initial human need to future Python algorithm.</p>
    </div>
  );
}

function Result({ result, voiceOn, speak }) {
  return (
    <div className="result-stack">
      <div className="score" onClick={() => voiceOn && speak(`Your prompt scored ${result.promptScore} out of 100.`)}>
        <span>{result.promptScore}</span><small>Score — tap to hear</small>
      </div>
      <div>
        <div className="section-title" style={{ marginBottom: 8 }}>
          <Layers size={18} /><h3 style={{ margin: 0, fontSize: '1rem' }}>Abstraction Map</h3>
        </div>
        {result.abstractionMap.map(item => (
          <article className="mapping" key={item.pattern}
            onClick={() => voiceOn && speak(`${item.pattern} maps to ${item.pythonConcept}. ${item.explanation}`)}>
            <strong>{item.pattern}</strong><span>{item.pythonConcept}</span><p>{item.explanation}</p>
          </article>
        ))}
      </div>
      <div className="code-block">
        <div><Code2 size={18} /> The Future Algorithm (Generated Python)</div>
        <pre>{result.generatedCode}</pre>
        <p onClick={() => voiceOn && speak(result.codeExplanation)}>{result.codeExplanation}</p>
      </div>
      {result.promptFeedback.length > 0 && (
        <>
          <div className="section-title" style={{ marginBottom: 8 }}>
            <Target size={18} /><h3 style={{ margin: 0, fontSize: '1rem' }}>Prompt Feedback</h3>
          </div>
          <ul className="feedback">
            {result.promptFeedback.map(item => <li key={item} onClick={() => voiceOn && speak(item)}>{item}</li>)}
          </ul>
        </>
      )}
      {result.misconceptions.length > 0 && (
        <div className="note"><strong>Thinking trap</strong>{result.misconceptions.map(item => <p key={item}>{item}</p>)}</div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
