"use client";

import { useState } from "react";

// --- TYPES ---
type IngredientKey = "matcha" | "strawberry" | "syrup" | "babypuke" | "milk" | "sugar";

// --- INGREDIENT CONFIG ---
const INGREDIENTS: {
  key: IngredientKey;
  label: string;
  emoji: string;
  color: string;
  blocked?: boolean;
  required?: boolean;
}[] = [
  { key: "matcha", label: "Matcha", emoji: "🍵", color: "#a8d8a8" },
  { key: "strawberry", label: "Strawberry", emoji: "🍓", color: "#ffb3c1" },
  { key: "syrup", label: "Banana Bread Syrup", emoji: "🍌", color: "#f4c97a" },
  { key: "babypuke", label: "Baby Puke", emoji: "🤢", color: "#b8d48a" },
  { key: "milk", label: "Milk", emoji: "🥛", color: "#fffaf0", required: true },
  { key: "sugar", label: "Sugar", emoji: "🍬", color: "#ffd6e7", blocked: true },
];

// --- DRINK NAMES ---
function getDrinkName(selected: Set<IngredientKey>): string {
  const has = (k: IngredientKey) => selected.has(k);
  if (!has("matcha") || !has("milk")) return "";

  const hasSyrup = has("syrup");
  const hasStrawberry = has("strawberry");
  const hasBabyPuke = has("babypuke");

  if (has("matcha") && hasBabyPuke && has("milk") && !hasStrawberry && !hasSyrup)
    return "The Daveus Special 🤢";
  if (has("matcha") && hasStrawberry && has("milk") && !hasSyrup && !hasBabyPuke)
    return "Strawberry Matcha 🍓";
  if (has("matcha") && hasSyrup && has("milk") && !hasStrawberry && !hasBabyPuke)
    return "Banana Bread Matcha Latte 🍌";
  if (has("matcha") && hasStrawberry && hasSyrup && has("milk") && !hasBabyPuke)
    return "Strawberry Banana Bread Matcha 🍓🍌";
  if (has("matcha") && has("milk") && !hasStrawberry && !hasSyrup && !hasBabyPuke)
    return "Matcha Latte ☕";

  return "The Clown Matcha 🤡";
}

// --- CUP INGREDIENT VISUALS ---
function MatchaLayer() {
  return (
    <div className="animate-swirl absolute bottom-4 left-0 right-0 flex flex-col items-center gap-1">
      <div style={{ display: "flex", gap: 4, justifyContent: "center", flexWrap: "wrap", padding: "0 16px" }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{
            width: 8 + (i % 3) * 4,
            height: 8 + (i % 2) * 4,
            borderRadius: "50%",
            background: `rgba(80, 160, 80, ${0.4 + (i % 3) * 0.15})`,
            filter: "blur(1px)",
          }} />
        ))}
      </div>
      <div style={{
        height: 28,
        width: "80%",
        borderRadius: 12,
        background: "linear-gradient(180deg, #7bc47b 0%, #5aaa5a 100%)",
        opacity: 0.85,
      }} />
    </div>
  );
}

function StrawberryLayer() {
  return (
    <div className="animate-drop absolute" style={{ bottom: 32, left: 0, right: 0 }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap", padding: "0 12px" }}>
        {["🍓", "🍓", "🍓", "🍓", "🍓"].map((s, i) => (
          <span key={i} className="animate-float" style={{
            fontSize: 22 + (i % 2) * 4,
            animationDelay: `${i * 0.3}s`,
            filter: "drop-shadow(0 2px 4px rgba(255,100,100,0.3))",
          }}>{s}</span>
        ))}
      </div>
    </div>
  );
}

function SyrupLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ borderRadius: "0 0 60px 60px" }}>
      {/* Full golden syrup pool filling the cup */}
      <div className="animate-drop" style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "55%",
        background: "linear-gradient(180deg, rgba(232,160,32,0.5) 0%, rgba(180,100,10,0.75) 100%)",
      }} />
      {/* Syrup streaks on walls */}
      {[10, 28, 48, 65, 82].map((left, i) => (
        <div key={i} className="animate-drop" style={{
          position: "absolute",
          top: "10%",
          left: `${left}%`,
          width: 4 + (i % 2) * 3,
          background: "linear-gradient(180deg, rgba(200,120,10,0.5), rgba(180,100,10,0.8))",
          borderRadius: "0 0 4px 4px",
          height: `${40 + (i % 3) * 15}%`,
          animationDelay: `${i * 0.08}s`,
        }} />
      ))}
      {/* Syrup gloss */}
      <div style={{
        position: "absolute",
        bottom: "52%",
        left: "8%",
        right: "8%",
        height: 10,
        background: "rgba(255,200,80,0.4)",
        borderRadius: "50%",
        filter: "blur(4px)",
      }} />
    </div>
  );
}

function BabyPukeLayer() {
  return (
    <div className="animate-wiggle absolute inset-0 pointer-events-none overflow-hidden">
      {/* Puke pool at bottom */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "45%",
        background: "linear-gradient(180deg, rgba(140,175,55,0.55) 0%, rgba(95,135,30,0.88) 100%)",
      }} />
      {/* Drips down the walls */}
      {[4, 16, 30, 44, 58, 72, 86].map((left, i) => (
        <div key={i} style={{
          position: "absolute",
          top: `${5 + (i % 4) * 9}%`,
          left: `${left}%`,
          width: 10 + (i % 3) * 7,
          height: `${28 + (i % 3) * 14}%`,
          borderRadius: "0 0 50% 50%",
          background: `hsl(${64 + i * 6}, 55%, ${42 + i * 2}%)`,
          opacity: 0.82,
        }} />
      ))}
      {/* Blobs splattered all over */}
      {[...Array(14)].map((_, i) => (
        <div key={`blob-${i}`} style={{
          position: "absolute",
          top: `${10 + (i * 6) % 68}%`,
          left: `${4 + (i * 13) % 84}%`,
          width: 16 + (i % 4) * 10,
          height: 12 + (i % 3) * 8,
          borderRadius: "40% 60% 55% 70% / 50% 45% 65% 50%",
          background: `hsl(${66 + i * 5}, 52%, ${46 + (i % 3) * 4}%)`,
          opacity: 0.78,
        }} />
      ))}
      {/* 🤢 emoji floating in the chaos */}
      {[20, 55, 80].map((left, i) => (
        <div key={`emoji-${i}`} style={{
          position: "absolute",
          top: `${25 + i * 18}%`,
          left: `${left}%`,
          fontSize: 16,
          opacity: 0.9,
          animation: `float ${1.8 + i * 0.4}s ease-in-out infinite`,
          animationDelay: `${i * 0.5}s`,
        }}>🤢</div>
      ))}
    </div>
  );
}

function MilkLayer() {
  return (
    <div className="animate-drop absolute bottom-0 left-0 right-0" style={{ height: 44 }}>
      <div style={{
        height: "100%",
        background: "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 100%)",
        borderRadius: "0 0 55px 55px",
        boxShadow: "inset 0 4px 8px rgba(200,200,255,0.3)",
      }} />
      <div style={{
        position: "absolute",
        top: -6,
        left: "10%",
        right: "10%",
        height: 14,
        background: "rgba(255,255,255,0.8)",
        borderRadius: "50%",
        filter: "blur(4px)",
      }} />
    </div>
  );
}

// --- CUP ---
function Cup({ selected }: { selected: Set<IngredientKey> }) {
  return (
    <div style={{ position: "relative", width: 180, height: 260, margin: "0 auto" }}>
      {/* Cup shape */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "rgba(255,255,255,0.35)",
        borderRadius: "16px 16px 64px 64px",
        border: "3px solid rgba(255,255,255,0.8)",
        boxShadow: "inset 0 0 24px rgba(255,255,255,0.4), 0 8px 32px rgba(168,216,168,0.3)",
        overflow: "hidden",
        backdropFilter: "blur(4px)",
      }}>
        {/* Ingredient layers — rendered bottom to top */}
        {selected.has("matcha") && <MatchaLayer />}
        {selected.has("syrup") && <SyrupLayer />}
        {selected.has("strawberry") && <StrawberryLayer />}
        {selected.has("babypuke") && <BabyPukeLayer />}
        {selected.has("milk") && <MilkLayer />}

        {/* Empty state */}
        {selected.size === 0 && (
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
            color: "rgba(100,150,100,0.5)",
            fontWeight: 600,
            textAlign: "center",
            padding: 16,
          }}>
            Add ingredients!
          </div>
        )}
      </div>

      {/* Cup rim */}
      <div style={{
        position: "absolute",
        top: -6,
        left: -8,
        right: -8,
        height: 18,
        background: "rgba(255,255,255,0.7)",
        borderRadius: 12,
        border: "2px solid rgba(255,255,255,0.9)",
        boxShadow: "0 2px 8px rgba(168,216,168,0.2)",
      }} />

      {/* Straw */}
      <div style={{
        position: "absolute",
        top: -40,
        right: 24,
        width: 10,
        height: 120,
        background: "linear-gradient(180deg, #ffb3c1, #ff8fab)",
        borderRadius: 6,
        transform: "rotate(5deg)",
        boxShadow: "2px 0 4px rgba(255,100,150,0.2)",
      }} />
    </div>
  );
}

// --- SUGAR POPUP ---
function SugarPopup({ onClose }: { onClose: () => void }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
    }} onClick={onClose}>
      <div className="animate-pop" onClick={e => e.stopPropagation()} style={{
        background: "white",
        borderRadius: 24,
        padding: "32px 40px",
        textAlign: "center",
        maxWidth: 320,
        boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
      }}>
        <div style={{ fontSize: 52, marginBottom: 12 }}>🚫</div>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: "#e05", marginBottom: 8 }}>
          Do you want diabetes?
        </h2>
        <p style={{ color: "#666", marginBottom: 24, fontSize: 15 }}>Not allowed 🍬</p>
        <button onClick={onClose} style={{
          background: "#ff4d6d",
          color: "white",
          border: "none",
          borderRadius: 12,
          padding: "10px 28px",
          fontWeight: 700,
          fontSize: 15,
          cursor: "pointer",
          fontFamily: "inherit",
        }}>OK fine 😤</button>
      </div>
    </div>
  );
}

// --- DRINK COLOR based on combo ---
function getDrinkColor(selected: Set<IngredientKey>): { base: string; foam: string; accent: string } {
  const has = (k: IngredientKey) => selected.has(k);
  // Babypuke: sickly yellow-green puke colour
  if (has("babypuke")) return { base: "#8db84a", foam: "#b0d060", accent: "#6a9a2a" };
  // Everything else: MATCHA GREEN base — other ingredients add accents only
  if (has("strawberry") && has("syrup")) return { base: "#3a8a3a", foam: "#68b868", accent: "#ff6b8a" };
  if (has("strawberry")) return { base: "#3a8a3a", foam: "#68b868", accent: "#ff8fab" };
  if (has("syrup")) return { base: "#3a8a3a", foam: "#68b868", accent: "#c89040" };
  return { base: "#3a8a3a", foam: "#68b868", accent: "#276a27" };
}

// --- FINAL DRINK CUP (result screen) ---
function FinalDrinkCup({ selected, drinkName }: { selected: Set<IngredientKey>; drinkName?: string }) {
  const colors = getDrinkColor(selected);
  const isDaveus = drinkName?.includes("Daveus");
  const isClown = drinkName?.includes("Clown");

  return (
    <div style={{ position: "relative", width: 200, height: 280, margin: "0 auto" }}>
      {/* Cup body */}
      <div style={{
        position: "absolute",
        inset: 0,
        borderRadius: "20px 20px 70px 70px",
        overflow: "hidden",
        border: "3px solid rgba(255,255,255,0.9)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.12), inset 0 0 30px rgba(255,255,255,0.3)",
        background: "rgba(255,255,255,0.2)",
        backdropFilter: "blur(6px)",
      }}>
        {/* Drink body */}
        <div className="animate-drop" style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "80%",
          background: `linear-gradient(180deg, ${colors.base}cc 0%, ${colors.accent}ee 100%)`,
        }} />

        {/* Strawberry accent blush layer */}
        {selected.has("strawberry") && !isDaveus && (
          <div className="animate-drop" style={{
            position: "absolute",
            bottom: "20%",
            left: "15%",
            right: "15%",
            height: "25%",
            background: "radial-gradient(ellipse, rgba(255,120,140,0.35) 0%, transparent 70%)",
            borderRadius: "50%",
          }} />
        )}

        {/* Syrup accent drizzle */}
        {selected.has("syrup") && !isDaveus && (
          <>
            {[18, 48, 78].map((l, i) => (
              <div key={i} style={{
                position: "absolute",
                top: "18%",
                left: `${l}%`,
                width: 5,
                height: "30%",
                background: "linear-gradient(180deg, rgba(200,130,20,0.55), rgba(160,90,10,0.75))",
                borderRadius: "0 0 4px 4px",
                animationDelay: `${i * 0.1}s`,
              }} />
            ))}
          </>
        )}

        {/* Milk foam swirl on top */}
        <div className="animate-drop" style={{
          position: "absolute",
          bottom: "75%",
          left: 0,
          right: 0,
          height: 36,
          background: `linear-gradient(180deg, rgba(255,255,255,0.98) 0%, ${colors.foam}88 100%)`,
          borderRadius: "50% 50% 0 0 / 100% 100% 0 0",
        }} />

        {/* Foam bubbles */}
        {[20, 38, 55, 70, 85].map((l, i) => (
          <div key={i} style={{
            position: "absolute",
            bottom: `${76 + (i % 3) * 2}%`,
            left: `${l}%`,
            width: 10 + (i % 2) * 8,
            height: 10 + (i % 2) * 8,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
            filter: "blur(1px)",
          }} />
        ))}

        {/* 🤡 CLOWN MATCHA: floating clown emojis inside */}
        {isClown && [
          { top: "12%", left: "10%", size: 26, delay: "0s" },
          { top: "30%", left: "68%", size: 22, delay: "0.3s" },
          { top: "50%", left: "22%", size: 28, delay: "0.6s" },
          { top: "62%", left: "60%", size: 20, delay: "0.2s" },
          { top: "78%", left: "38%", size: 24, delay: "0.5s" },
          { top: "20%", left: "50%", size: 18, delay: "0.8s" },
        ].map((c, i) => (
          <div key={i} style={{
            position: "absolute",
            top: c.top,
            left: c.left,
            fontSize: c.size,
            animation: `float 2s ease-in-out infinite`,
            animationDelay: c.delay,
            zIndex: 2,
          }}>🤡</div>
        ))}

        {/* 🤢 DAVEUS SPECIAL: baby puke EVERYWHERE */}
        {isDaveus && (
          <>
            {/* Puke pool */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: "50%",
              background: "linear-gradient(180deg, rgba(130,168,45,0.6) 0%, rgba(88,128,22,0.9) 100%)",
            }} />
            {/* Drips down walls */}
            {[3, 14, 27, 42, 57, 71, 85].map((left, i) => (
              <div key={i} style={{
                position: "absolute",
                top: `${4 + (i % 4) * 8}%`,
                left: `${left}%`,
                width: 11 + (i % 3) * 7,
                height: `${30 + (i % 3) * 13}%`,
                borderRadius: "0 0 50% 50%",
                background: `hsl(${62 + i * 6}, 56%, ${40 + i * 2}%)`,
                opacity: 0.85,
              }} />
            ))}
            {/* Splatter blobs all over */}
            {[...Array(16)].map((_, i) => (
              <div key={`s${i}`} style={{
                position: "absolute",
                top: `${8 + (i * 5) % 70}%`,
                left: `${3 + (i * 12) % 86}%`,
                width: 14 + (i % 4) * 9,
                height: 10 + (i % 3) * 7,
                borderRadius: "45% 55% 50% 65% / 55% 45% 60% 50%",
                background: `hsl(${65 + i * 4}, 53%, ${44 + (i % 3) * 4}%)`,
                opacity: 0.78,
              }} />
            ))}
            {/* 🤢 emojis */}
            {[15, 55, 82].map((left, i) => (
              <div key={`e${i}`} style={{
                position: "absolute",
                top: `${22 + i * 20}%`,
                left: `${left}%`,
                fontSize: 20,
                animation: `float 2.2s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}>🤢</div>
            ))}
          </>
        )}

        {/* Shine on glass */}
        <div style={{
          position: "absolute",
          top: "8%",
          left: "8%",
          width: "18%",
          height: "40%",
          background: "linear-gradient(180deg, rgba(255,255,255,0.6), transparent)",
          borderRadius: 20,
          filter: "blur(2px)",
        }} />
      </div>

      {/* Cup rim */}
      <div style={{
        position: "absolute",
        top: -7,
        left: -10,
        right: -10,
        height: 20,
        background: "rgba(255,255,255,0.85)",
        borderRadius: 14,
        border: "2px solid rgba(255,255,255,0.95)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }} />

      {/* Straw */}
      <div style={{
        position: "absolute",
        top: -52,
        right: 30,
        width: 12,
        height: 140,
        background: "linear-gradient(180deg, #ffb3c1, #ff8fab, #ffb3c1)",
        borderRadius: 8,
        transform: "rotate(6deg)",
        boxShadow: "2px 0 6px rgba(255,100,150,0.25)",
      }} />

      {/* Steam */}
      {[30, 50, 70].map((l, i) => (
        <div key={i} style={{
          position: "absolute",
          top: -28 - i * 8,
          left: `${l}%`,
          fontSize: 14,
          opacity: 0.4,
          animation: `float ${1.5 + i * 0.3}s ease-in-out infinite`,
          animationDelay: `${i * 0.4}s`,
        }}>〰️</div>
      ))}
    </div>
  );
}

// --- RESULT SCREEN ---
function ResultScreen({ drinkName, selected, onReset }: {
  drinkName: string;
  selected: Set<IngredientKey>;
  onReset: () => void;
}) {
  const ingredients = INGREDIENTS.filter(i => selected.has(i.key));
  return (
    <div className="animate-fade-up" style={{ textAlign: "center", padding: "32px 16px" }}>
      <div style={{ fontSize: 48, marginBottom: 8 }}>✨</div>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: "#2d6a2d", marginBottom: 8 }}>
        {drinkName}
      </h2>
      <p style={{ color: "#5a8a5a", marginBottom: 32, fontSize: 15 }}>
        Your matcha masterpiece is ready!
      </p>

      <FinalDrinkCup selected={selected} drinkName={drinkName} />

      {/* Ingredients used */}
      <div style={{ marginTop: 24, display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap" }}>
        {ingredients.map(i => (
          <span key={i.key} style={{
            background: i.color,
            borderRadius: 20,
            padding: "4px 12px",
            fontSize: 12,
            fontWeight: 700,
            color: "#2d5a2d",
          }}>{i.emoji} {i.label}</span>
        ))}
      </div>

      <div style={{ marginTop: 28, display: "flex", justifyContent: "center", gap: 12 }}>
        <button onClick={onReset} style={{
          background: "#a8d8a8",
          color: "#1a4a1a",
          border: "none",
          borderRadius: 14,
          padding: "12px 28px",
          fontWeight: 700,
          fontSize: 15,
          cursor: "pointer",
          fontFamily: "inherit",
        }}>
          Make Another 🍵
        </button>
      </div>
    </div>
  );
}

// --- MAIN ---
export default function Home() {
  const [selected, setSelected] = useState<Set<IngredientKey>>(new Set());
  const [showSugar, setShowSugar] = useState(false);
  const [showMilkWarning, setShowMilkWarning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const toggle = (key: IngredientKey) => {
    if (key === "sugar") { setShowSugar(true); return; }
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });
    setShowMilkWarning(false);
  };

  const handleMakeIt = () => {
    if (!selected.has("milk")) { setShowMilkWarning(true); return; }
    if (!selected.has("matcha")) return;
    setResult(getDrinkName(selected));
  };

  const handleReset = () => {
    setSelected(new Set());
    setResult(null);
    setShowMilkWarning(false);
  };

  const canMake = selected.has("matcha") && selected.has("milk");

  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e8f8e8 0%, #f0fff0 50%, #e8f4ff 100%)",
      fontFamily: "var(--font-nunito), sans-serif",
      padding: "24px 16px",
    }}>
      {showSugar && <SugarPopup onClose={() => setShowSugar(false)} />}

      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <h1 style={{ fontSize: 32, fontWeight: 900, color: "#2d6a2d", marginBottom: 4 }}>
            Build Your Matcha 🍵
          </h1>
          <p style={{ color: "#6aaa6a", fontSize: 14 }}>Pick your ingredients and make something delicious</p>
        </div>

        {result ? (
          <ResultScreen drinkName={result} selected={selected} onReset={handleReset} />
        ) : (
          <>
            {/* Cup preview */}
            <div style={{
              background: "rgba(255,255,255,0.6)",
              borderRadius: 24,
              padding: "28px 16px",
              marginBottom: 24,
              boxShadow: "0 4px 24px rgba(168,216,168,0.2)",
              backdropFilter: "blur(8px)",
            }}>
              <Cup selected={selected} />
              {selected.size > 0 && (
                <div style={{ textAlign: "center", marginTop: 16, display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap" }}>
                  {INGREDIENTS.filter(i => selected.has(i.key)).map(i => (
                    <span key={i.key} style={{
                      background: i.color,
                      borderRadius: 20,
                      padding: "4px 12px",
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#2d6a2d",
                    }}>{i.emoji} {i.label}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Ingredients grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginBottom: 20,
            }}>
              {INGREDIENTS.map(ing => {
                const isSelected = selected.has(ing.key);
                const isBlocked = ing.blocked;
                const isRequired = ing.required;
                return (
                  <button
                    key={ing.key}
                    onClick={() => toggle(ing.key)}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 16,
                      border: `2px solid ${isSelected ? "#5aaa5a" : "rgba(168,216,168,0.5)"}`,
                      background: isSelected ? ing.color : "rgba(255,255,255,0.7)",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      transition: "all 0.2s",
                      boxShadow: isSelected ? `0 4px 12px ${ing.color}88` : "none",
                      transform: isSelected ? "scale(1.02)" : "scale(1)",
                    }}
                  >
                    <span style={{ fontSize: 24 }}>{ing.emoji}</span>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "#2d5a2d" }}>
                        {ing.label}
                      </div>
                      {isRequired && (
                        <div style={{ fontSize: 10, color: "#5aaa5a", fontWeight: 600 }}>required</div>
                      )}
                    </div>
                    {isSelected && <span style={{ marginLeft: "auto", color: "#5aaa5a", fontSize: 16 }}>✓</span>}
                  </button>
                );
              })}
            </div>

            {/* Milk warning */}
            {showMilkWarning && (
              <div className="animate-fade-up" style={{
                background: "#fff3cd",
                border: "1.5px solid #ffc107",
                borderRadius: 12,
                padding: "10px 16px",
                marginBottom: 16,
                fontSize: 13,
                fontWeight: 700,
                color: "#856404",
                textAlign: "center",
              }}>
                🥛 Milk is required! Your matcha needs it.
              </div>
            )}

            {/* Make It button */}
            <button
              onClick={handleMakeIt}
              disabled={!selected.has("matcha")}
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: 16,
                border: "none",
                background: canMake
                  ? "linear-gradient(135deg, #5aaa5a, #3a8a3a)"
                  : "rgba(168,216,168,0.4)",
                color: canMake ? "white" : "#9ac89a",
                fontWeight: 900,
                fontSize: 17,
                cursor: canMake ? "pointer" : "not-allowed",
                fontFamily: "inherit",
                transition: "all 0.2s",
                boxShadow: canMake ? "0 6px 20px rgba(90,170,90,0.4)" : "none",
              }}
            >
              {!selected.has("matcha") ? "Add matcha to start 🍵" : !selected.has("milk") ? "Don't forget milk! 🥛" : "Make It! ✨"}
            </button>
          </>
        )}
      </div>
    </main>
  );
}
