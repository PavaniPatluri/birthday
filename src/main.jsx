import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const CONFIG = {
  name: "My Love",
  birthdayLine: "Happy Birthday",
  introTitle: "YOU GOT A MAIL",
  letter: "Happiest Birthday Swaappss!!(Saarrpp) ❤️🥹🫂\n\nNuvvu na life lo undadam honestly chala special. Mana silly fights, endless talks, random jokes, teasing and crazy memories anni eppatiki special eh. Sometimes words lo cheppalekapoyina, you really mean a lot to me. ❤️\n\nLife lo nuvvu anukunnavi anni jaragali, nee dreams anni fulfil avvali. Eppudu happy ga undali, face meedha smile alane undali. Enni ups and downs vachina, never lose yourself. You deserve all the happiness in this world.\n\nManam entha busy ayina, entha distance unna, mana bond matram eppatiki ilane undali. Fights, arguments enni vachina, friendship matram change avvakudadhu. 😂❤️\n\nAlways remember, nee happiness lo celebrate cheyadaniki, bad times lo support ga undadaniki nenu eppudu unta.\n\nOnce again, happiest birthday! More memories, more craziness and many more birthdays together. Love you loads ra! 🫶🏻🧿",
  shortWish: "No matter what happens, I will always be here for you, loving you more and more each day. Wishing you the happiest birthday ever!",
  socialHandle: "@YOUR_HANDLE",
  // Replace these with your own photos in public/photos and update the paths.
  photos: ["/photos/photo1.jpg", "/photos/photo2.jpg", "/photos/photo3.jpg", "/photos/photo4.jpg"]
};

const PARTY_PROPS = [
  { icon: "🧸", className: "prop-tl" },
  { icon: "🥂", className: "prop-tr" },
  { icon: "🐻", className: "prop-bl" },
  { icon: "🎉", className: "prop-br" },
  { icon: "🎈", className: "prop-ml" },
  { icon: "🥳", className: "prop-mr" },
  { icon: "🧸", className: "prop-tc" },
  { icon: "🎊", className: "prop-bc" }
];

const CONFETTI_COLORS = ["#ffd166", "#ff4d8d", "#38bdf8", "#a855f7", "#fb923c", "#4ade80", "#f43f5e"];

// Tapered 3D-curled ribbon shapes: light front face + darker shaded twist undersides
const STREAMER_SHAPES = [
  {
    viewBox: "0 0 64 140",
    width: 34,
    height: 76,
    front:
      "M26 4 C46 12, 54 28, 36 42 C24 51, 14 58, 28 70 C44 84, 48 98, 30 112 C18 122, 16 130, 12 138 C20 128, 28 118, 38 108 C54 94, 48 78, 32 65 C20 55, 30 48, 42 38 C58 24, 48 8, 26 4 Z",
    shade:
      "M36 42 C26 48, 18 54, 24 62 C29 56, 36 50, 42 44 Z M30 112 C24 118, 18 126, 12 138 C20 128, 28 120, 34 114 Z"
  },
  {
    viewBox: "0 0 70 130",
    width: 36,
    height: 68,
    front:
      "M44 4 C22 14, 14 28, 32 42 C48 54, 52 66, 34 78 C18 88, 18 102, 34 114 C42 120, 48 124, 54 128 C44 120, 34 112, 26 102 C18 92, 28 84, 42 74 C58 62, 52 46, 36 36 C22 26, 28 14, 44 4 Z",
    shade:
      "M32 42 C42 48, 48 54, 44 62 C38 56, 30 50, 26 44 Z M34 114 C42 120, 48 124, 54 128 C46 122, 40 118, 34 112 Z"
  },
  {
    viewBox: "0 0 120 56",
    width: 58,
    height: 28,
    front:
      "M4 28 C14 10, 30 10, 42 26 C52 38, 66 38, 76 24 C86 10, 100 12, 116 26 C102 18, 90 18, 80 30 C68 46, 50 46, 38 30 C28 18, 16 18, 4 28 Z",
    shade:
      "M38 30 C48 42, 62 44, 72 34 C64 38, 52 38, 42 26 Z"
  }
];

const STREAMER_PALETTE = [
  { main: "#06b6d4", shade: "#0e7490" },
  { main: "#fbbf24", shade: "#d97706" },
  { main: "#f43f8e", shade: "#be185d" },
  { main: "#fb923c", shade: "#c2410c" },
  { main: "#a855f7", shade: "#7e22ce" }
];

const CONFETTI_PIECES = Array.from({ length: 68 }, (_, i) => {
  const isRibbon = i % 6 === 0;
  const isDot = !isRibbon && i % 4 === 0;
  const duration = isRibbon
    ? 6.4 + ((i * 5) % 6) * 0.65
    : 4.8 + ((i * 7) % 10) * 0.42;
  const delay = -(((i * 1.37) % duration));
  const palette = STREAMER_PALETTE[i % STREAMER_PALETTE.length];
  const shape = STREAMER_SHAPES[i % STREAMER_SHAPES.length];

  return {
    id: i,
    isRibbon,
    isDot,
    shape,
    palette,
    left: `${(i * 1.49 + (i % 7) * 2.1) % 96 + 2}%`,
    delay: `${delay.toFixed(2)}s`,
    duration: `${duration.toFixed(2)}s`,
    width: isDot ? `${6 + (i % 2) * 2}px` : `${5 + (i % 4) * 1.5}px`,
    height: isDot ? `${6 + (i % 2) * 2}px` : `${7 + ((i + 2) % 4) * 2}px`,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    drift: `${((i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 10))}px`,
    spin: isRibbon
      ? `${((i % 2 === 0 ? 1 : -1) * (28 + (i % 3) * 14))}deg`
      : `${((i % 2 === 0 ? 1 : -1) * (240 + (i % 4) * 90))}deg`,
    tilt: `${(i * 37) % 360}deg`,
    opacity: isRibbon ? 0.92 : 0.7 + (i % 3) * 0.1
  };
});

function App() {
  const [screen, setScreen] = useState("mail");
  const [opened, setOpened] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [cakeReady, setCakeReady] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.7;

    const tryPlay = () => {
      audio.play().then(() => setMusicOn(true)).catch(() => {});
    };

    tryPlay();
    const onFirstTap = () => {
      if (audio.paused) tryPlay();
      window.removeEventListener("pointerdown", onFirstTap);
    };
    window.addEventListener("pointerdown", onFirstTap, { once: true });
    return () => window.removeEventListener("pointerdown", onFirstTap);
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setMusicOn(true)).catch(() => {});
    } else {
      audio.pause();
      setMusicOn(false);
    }
  };

  const triggerBurst = () => setBurstKey((k) => k + 1);

  const startSurprise = () => {
    setScreen("cake");
    setCakeReady(false);
    setOpened(true);
    triggerBurst();
  };

  const goToMessage = () => {
    setScreen("message");
    setOpened(true);
    triggerBurst();
  };

  const goToFlower = () => {
    setScreen("flower");
    triggerBurst();
  };

  useEffect(() => {
    if (screen === "cake" && cakeReady) {
      const timer = setTimeout(goToMessage, 7000);
      return () => clearTimeout(timer);
    }
    if (screen === "message") {
      const timer = setTimeout(goToFlower, 20000);
      return () => clearTimeout(timer);
    }
  }, [screen, cakeReady]);

  return (
    <main className="app-shell">
      <audio ref={audioRef} src="/birthday-song.mp3" loop preload="auto" />
      <button
        className="music-toggle"
        onClick={toggleMusic}
        aria-label={musicOn ? "Mute birthday song" : "Play birthday song"}
        title={musicOn ? "Mute song" : "Play song"}
      >
        {musicOn ? "🔊" : "🔇"}
      </button>
      <div className="grain" />
      {screen === "mail" && (
        <div className="confetti-layer" key={burstKey} aria-hidden="true">
          {CONFETTI_PIECES.map((p) =>
            p.isRibbon ? (
              <svg
                key={p.id}
                className="confetti-piece falling-streamer"
                viewBox={p.shape.viewBox}
                style={{
                  left: p.left,
                  width: `${p.shape.width}px`,
                  height: `${p.shape.height}px`,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                  "--drift": p.drift,
                  "--spin": p.spin,
                  "--tilt": p.tilt,
                  "--alpha": p.opacity
                }}
              >
                <path d={p.shape.front} fill={p.palette.main} />
                <path d={p.shape.shade} fill={p.palette.shade} opacity="0.85" />
              </svg>
            ) : (
              <span
                key={p.id}
                className={`confetti-piece ${p.isDot ? "confetti-dot" : ""}`}
                style={{
                  left: p.left,
                  width: p.width,
                  height: p.height,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                  backgroundColor: p.color,
                  "--drift": p.drift,
                  "--spin": p.spin,
                  "--tilt": p.tilt,
                  "--alpha": p.opacity
                }}
              />
            )
          )}
        </div>
      )}
      {screen === "mail" && (
        <div className="party-props" aria-hidden="true">
          {PARTY_PROPS.map((prop) => (
            <span key={prop.className} className={`party-prop ${prop.className}`}>
              {prop.icon}
            </span>
          ))}
        </div>
      )}

      {screen === "mail" && (
        <section className="mail-screen fade-in">
          <p className="party-kicker">🥳 HAPPY BIRTHDAY! CHEERS TO YOU 🥂✨</p>
          <h1>{CONFIG.introTitle}</h1>
          <button
            className={`envelope ${opened ? "open" : ""}`}
            onClick={startSurprise}
            aria-label="Open your birthday mail"
          >
            <span className="envelope-back" />
            <span className="letter-inside" />
            <span className="envelope-front" />
            <span className="wax-seal">♥</span>
          </button>
          <p className="tap-hint">tap the envelope for a surprise! 🧸🎂</p>
        </section>
      )}

      {screen === "cake" && !cakeReady && (
        <CakeIntro onDone={() => setCakeReady(true)} />
      )}

      {screen === "cake" && cakeReady && (
        <section className="cake-screen fade-in">
          <div className="birthday-panel">
            <p className="script-heading">{CONFIG.birthdayLine}</p>
            <CakeScene />
            <p className="wish">{CONFIG.shortWish}</p>
            <button className="text-button" onClick={goToMessage}>continue →</button>
          </div>
          <div className="photo-strip">
            {CONFIG.photos.map((src, i) => <div className="polaroid" key={src}><img src={src} onError={hideBrokenImage} alt={`Memory ${i + 1}`} /></div>)}
            <p className="strip-caption">little moments, big memories ♡</p>
          </div>
        </section>
      )}

      {screen === "message" && (
        <section className="message-screen fade-in">
          <article className="letter-card">
            <div className="letter-seal">♥</div>
            <div className="letter-photos">
              {CONFIG.photos.map((src, i) => <img src={src} onError={hideBrokenImage} alt={`Memory ${i + 1}`} key={src} />)}
            </div>
            <div className="letter-copy">
              <p className="script-heading">{CONFIG.birthdayLine}</p>
              <p>{CONFIG.letter}</p>
              <p className="signature">With all my love ♡</p>
            </div>
            <div className="hanging-hearts">♡　♥</div>
          </article>
          <button className="text-button back-message" onClick={goToFlower}>continue →</button>
        </section>
      )}

      {screen === "flower" && (
        <section className="flower-screen fade-in">
          <p className="flower-title">Flowers for you</p>
          <p className="flower-note">A bouquet full of hugs.</p>
          <div className="bouquet">
            <img
              src="/real-bouquet.png"
              alt="Real Flower Bouquet"
              className="real-flower"
            />
          </div>
          <p className="flower-pop-quote">Flowers for someone who's already prettier than the entire garden. 🙈</p>
          <button className="text-button" onClick={startSurprise}>↻ replay</button>
        </section>
      )}

      <footer className="footer">{screen !== "mail" && <span>made with love ♡</span>}</footer>
    </main>
  );
}

function VideoPuppy({ cheering = false, className = "" }) {
  return (
    <svg className={`puppy-svg ${className}`} viewBox="0 0 120 115" aria-hidden="true">
      {/* Stubby legs */}
      <ellipse cx="47" cy="96" rx="8" ry="10" fill="#c69363" stroke="#2b1810" strokeWidth="3" />
      <ellipse cx="73" cy="96" rx="8" ry="10" fill="#c69363" stroke="#2b1810" strokeWidth="3" />
      {/* Chubby body */}
      <ellipse cx="60" cy="79" rx="22" ry="18" fill="#c69363" stroke="#2b1810" strokeWidth="3" />
      {/* Stubby arms */}
      <ellipse cx="36" cy="76" rx="8" ry="6" transform="rotate(-20 36 76)" fill="#c69363" stroke="#2b1810" strokeWidth="3" />
      <ellipse cx="84" cy="76" rx="8" ry="6" transform="rotate(20 84 76)" fill="#c69363" stroke="#2b1810" strokeWidth="3" />
      {/* Floppy round ears */}
      <ellipse cx="29" cy="48" rx="13" ry="16" transform="rotate(14 29 48)" fill="#c69363" stroke="#2b1810" strokeWidth="3" />
      <ellipse cx="91" cy="48" rx="13" ry="16" transform="rotate(-14 91 48)" fill="#c69363" stroke="#2b1810" strokeWidth="3" />
      {/* Round puffy head */}
      <ellipse cx="60" cy="44" rx="29" ry="25" fill="#c69363" stroke="#2b1810" strokeWidth="3" />
      {/* Signature forehead curl */}
      <path d="M53 28 C53 22, 60 22, 60 27 C60 31, 55 31, 56 27 C57 23, 66 23, 66 29" fill="none" stroke="#2b1810" strokeWidth="2.4" strokeLinecap="round" />
      {/* Eyes & mouth */}
      {cheering ? (
        <>
          <path d="M44 41 L50 45 L44 49" fill="none" stroke="#2b1810" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M76 41 L70 45 L76 49" fill="none" stroke="#2b1810" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M56 50 Q60 61 64 50 Z" fill="#e65353" stroke="#2b1810" strokeWidth="2.2" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <ellipse cx="48" cy="45" rx="3.4" ry="4.6" fill="#2b1810" />
          <ellipse cx="72" cy="45" rx="3.4" ry="4.6" fill="#2b1810" />
          <circle cx="47" cy="43.5" r="1.2" fill="#fff" />
          <circle cx="71" cy="43.5" r="1.2" fill="#fff" />
          <path d="M55 50 Q57.5 53 60 50 Q62.5 53 65 50" fill="none" stroke="#2b1810" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {/* Red bow tie */}
      <path d="M60 67 L48 61 L48 73 Z" fill="#e65353" stroke="#2b1810" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M60 67 L72 61 L72 73 Z" fill="#e65353" stroke="#2b1810" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="60" cy="67" r="3.6" fill="#e65353" stroke="#2b1810" strokeWidth="2.4" />
    </svg>
  );
}

function CakeIntro({ onDone }) {
  const [step, setStep] = useState(3); // 3, 2, 1, 0 (blow/blackout), -1 (dance)

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(2), 800),
      setTimeout(() => setStep(1), 1600),
      setTimeout(() => setStep(0), 2400),
      setTimeout(() => setStep(-1), 2950),
      setTimeout(() => onDone(), 5400)
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <section className={`cake-intro fade-in ${step === 0 ? "blackout" : ""}`}>
      {step > 0 && (
        <>
          <p className="intro-caption">Blow the candle.</p>
          <div className="intro-count">{step}</div>
          <div className="intro-stage">
            <div className="intro-puppy-peek">
              <VideoPuppy />
            </div>
            <div className="intro-candle-cake">
              <div className="intro-candle">
                <span className="intro-flame" />
              </div>
              <div className="intro-slice" />
              <div className="intro-plate" />
            </div>
          </div>
        </>
      )}

      {step === -1 && (
        <div className="intro-celebrate fade-in">
          <p className="intro-cheer-title">HAPPY BIRTHDAY SWAAPPSSS!! 🎉</p>
          <div className="intro-puppy-dance">
            <VideoPuppy cheering />
          </div>
        </div>
      )}

      <div className="intro-actions">
        <button className="text-button" onClick={onDone}>continue →</button>
      </div>
    </section>
  );
}

function CakeScene() {
  return (
    <div className="cake-scene">
      <svg className="fancy-cake-svg" viewBox="0 28 260 222" aria-label="Animated birthday cake">
        {/* Pastel plate */}
        <ellipse cx="130" cy="226" rx="116" ry="18" fill="#cbe8e0" stroke="#2b1810" strokeWidth="3" />
        <ellipse cx="130" cy="223" rx="102" ry="12" fill="#dff3ed" />

        {/* Bottom tier: chocolate + cream polka-dot layer */}
        <rect x="44" y="144" width="172" height="76" rx="10" fill="#6b2d2d" stroke="#2b1810" strokeWidth="3" />
        <rect x="44" y="168" width="172" height="22" fill="#fff2d6" stroke="#2b1810" strokeWidth="2.5" />
        <rect x="44" y="190" width="172" height="10" fill="#f48fb1" stroke="#2b1810" strokeWidth="2" />
        {/* Polka dots on cream layer */}
        {[58, 76, 94, 112, 130, 148, 166, 184, 202].map((cx, idx) => (
          <circle key={cx} cx={cx} cy={idx % 2 === 0 ? 176 : 182} r="2.6" fill="#4a2018" />
        ))}

        {/* Pink/coral frosting drips */}
        <path
          d="M44 144 Q44 134 56 134 L204 134 Q216 134 216 144 L216 164 Q208 176 202 162 Q196 148 190 168 Q184 182 178 164 Q170 150 162 172 Q154 188 148 166 Q140 150 132 170 Q124 186 116 164 Q108 148 100 172 Q92 186 84 164 Q76 150 68 170 Q60 184 54 162 Q48 150 44 164 Z"
          fill="#ff6b6b"
          stroke="#2b1810"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Strawberries & cream dollops at base */}
        {[54, 92, 130, 168, 206].map((x) => (
          <g key={`berry-${x}`}>
            <path d={`M${x} 210 Q${x - 10} 214 ${x - 8} 224 Q${x} 230 ${x + 8} 224 Q${x + 10} 214 ${x} 210 Z`} fill="#ff4d6d" stroke="#2b1810" strokeWidth="2.4" />
            <circle cx={x - 2} cy="218" r="1" fill="#ffd166" />
            <circle cx={x + 2} cy="221" r="1" fill="#ffd166" />
          </g>
        ))}
        {[73, 111, 149, 187].map((x) => (
          <path key={`cream-${x}`} d={`M${x} 208 Q${x - 10} 222 ${x} 226 Q${x + 10} 222 ${x} 208 Z`} fill="#fff8e7" stroke="#2b1810" strokeWidth="2.4" />
        ))}

        {/* Side star wands */}
        <g className="cake-wand left">
          <line x1="56" y1="134" x2="30" y2="96" stroke="#e5e5e5" strokeWidth="4" strokeLinecap="round" />
          <circle cx="56" cy="134" r="8" fill="#6b2d2d" stroke="#2b1810" strokeWidth="2.4" />
          <polygon points="28,74 33,85 45,86 36,94 38,106 28,100 18,106 20,94 11,86 23,85" fill="#ffe066" stroke="#2b1810" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
        <g className="cake-wand right">
          <line x1="204" y1="134" x2="230" y2="96" stroke="#e5e5e5" strokeWidth="4" strokeLinecap="round" />
          <circle cx="204" cy="134" r="8" fill="#6b2d2d" stroke="#2b1810" strokeWidth="2.4" />
          <polygon points="232,74 237,85 249,86 240,94 242,106 232,100 222,106 224,94 215,86 227,85" fill="#ffe066" stroke="#2b1810" strokeWidth="2.4" strokeLinejoin="round" />
        </g>

        {/* Top tier: lavender with blue frosting swags */}
        <rect x="68" y="82" width="124" height="56" rx="8" fill="#e0bbe4" stroke="#2b1810" strokeWidth="3" />
        <path d="M68 90 Q98 130 130 92 Q162 130 192 90 L192 136 Q160 144 130 136 Q100 144 68 136 Z" fill="#72aef8" stroke="#2b1810" strokeWidth="2.5" opacity=".9" />
        {/* Top scalloped blue rim */}
        <ellipse cx="130" cy="82" rx="64" ry="11" fill="#72aef8" stroke="#2b1810" strokeWidth="2.8" />
        <ellipse cx="130" cy="80" rx="54" ry="7" fill="#eabffa" />

        {/* Little stars & flowers on top tier */}
        {[82, 114, 146, 178].map((x) => (
          <polygon key={`star-${x}`} className="cake-twinkle" points={`${x},102 ${x + 3},108 ${x + 9},109 ${x + 4},113 ${x + 6},119 ${x},116 ${x - 6},119 ${x - 4},113 ${x - 9},109 ${x - 3},108`} fill="#ffe066" stroke="#2b1810" strokeWidth="1.6" />
        ))}
        {[98, 130, 162].map((x) => (
          <circle key={`fl-${x}`} cx={x} cy="92" r="5" fill="#ffe066" stroke="#2b1810" strokeWidth="1.8" />
        ))}
        <circle cx="110" cy="80" r="5" fill="#4361ee" stroke="#2b1810" strokeWidth="1.8" />
        <circle cx="150" cy="80" r="5" fill="#4361ee" stroke="#2b1810" strokeWidth="1.8" />

        {/* 3 Striped candles with flickering flames */}
        {[92, 130, 168].map((x, idx) => (
          <g key={`candle-${x}`}>
            <rect x={x - 4} y="56" width="8" height="24" rx="2" fill="#ffd166" stroke="#2b1810" strokeWidth="2.2" />
            <line x1={x - 4} y1="64" x2={x + 4} y2="60" stroke="#ef476f" strokeWidth="3" />
            <line x1={x - 4} y1="73" x2={x + 4} y2="69" stroke="#ef476f" strokeWidth="3" />
            <path
              className="svg-flame"
              style={{ animationDelay: `${idx * 0.08}s` }}
              d={`M${x} 36 Q${x + 7} 46 ${x} 54 Q${x - 7} 46 ${x} 36 Z`}
              fill="#ffb703"
              stroke="#2b1810"
              strokeWidth="2"
            />
            <circle cx={x} cy="48" r="2.2" fill="#fff7b2" />
          </g>
        ))}
      </svg>

      <div className="cake-pop-banner">
        <span>🎉</span> Happy Birthday Swaappsss!! <span>🥳</span>
      </div>
    </div>
  );
}

function hideBrokenImage(event) {
  event.currentTarget.style.display = "none";
}

createRoot(document.getElementById("root")).render(<App />);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}