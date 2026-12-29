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

const RIBBON_PATHS = [
  "M18 0 C32 18, 4 36, 20 54 C34 70, 6 88, 22 108 C34 122, 12 136, 16 146",
  "M22 0 C6 18, 38 32, 14 50 C-4 66, 36 80, 12 96 C0 108, 28 122, 16 136",
  "M16 0 C34 14, 2 30, 24 44 C40 54, 4 68, 22 82 C36 94, 8 108, 18 120"
];

const HANGING_RIBBONS = [
  { left: "6%", color: "#ffd166", path: RIBBON_PATHS[0], delay: "0s", height: 135 },
  { left: "19%", color: "#38bdf8", path: RIBBON_PATHS[1], delay: ".4s", height: 155 },
  { left: "34%", color: "#ff4d8d", path: RIBBON_PATHS[2], delay: ".8s", height: 120 },
  { left: "64%", color: "#a855f7", path: RIBBON_PATHS[1], delay: ".3s", height: 150 },
  { left: "79%", color: "#fb923c", path: RIBBON_PATHS[0], delay: ".9s", height: 125 },
  { left: "91%", color: "#f43f5e", path: RIBBON_PATHS[2], delay: ".5s", height: 145 }
];

const CONFETTI_PIECES = Array.from({ length: 44 }, (_, i) => ({
  id: i,
  isRibbon: i % 3 === 0,
  path: RIBBON_PATHS[i % RIBBON_PATHS.length],
  left: `${(i * 2.3 + (i % 5) * 1.6) % 96 + 2}%`,
  delay: `${(i % 6) * 0.05}s`,
  duration: `${1.4 + (i % 4) * 0.25}s`,
  width: `${8 + (i % 3) * 3}px`,
  height: `${14 + (i % 3) * 4}px`,
  color: ["#ffd166", "#ff4d8d", "#38bdf8", "#a855f7", "#fb923c", "#4ade80"][i % 6],
  rotate: `${(i * 41) % 360}deg`
}));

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

  const choose = (gift) => {
    setScreen(gift);
    setOpened(false);
    if (gift === "cake") setCakeReady(false);
    triggerBurst();
  };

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
                className="confetti-piece curly-ribbon"
                viewBox="0 0 40 150"
                style={{
                  left: p.left,
                  animationDelay: p.delay,
                  animationDuration: p.duration
                }}
              >
                <path d={p.path} fill="none" stroke={p.color} strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            ) : (
              <span
                key={p.id}
                className="confetti-piece"
                style={{
                  left: p.left,
                  width: p.width,
                  height: p.height,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                  backgroundColor: p.color,
                  transform: `rotate(${p.rotate})`
                }}
              />
            )
          )}
        </div>
      )}
      {(screen === "mail" || screen === "choices") && (
        <>
          <div className="hanging-ribbons" aria-hidden="true">
            {HANGING_RIBBONS.map((r, idx) => (
              <svg
                key={idx}
                className="hanging-ribbon"
                viewBox="0 0 40 150"
                style={{ left: r.left, height: `${r.height}px`, animationDelay: r.delay }}
              >
                <path d={r.path} fill="none" stroke={r.color} strokeWidth="5" strokeLinecap="round" />
              </svg>
            ))}
          </div>
          <div className="party-props" aria-hidden="true">
            {PARTY_PROPS.map((prop) => (
              <span key={prop.className} className={`party-prop ${prop.className}`}>
                {prop.icon}
              </span>
            ))}
          </div>
        </>
      )}

      {screen === "mail" && (
        <section className="mail-screen fade-in">
          <p className="party-kicker">🥳 HAPPY BIRTHDAY! CHEERS TO YOU 🥂✨</p>
          <h1>{CONFIG.introTitle}</h1>
          <button
            className={`envelope ${opened ? "open" : ""}`}
            onClick={() => {
              setScreen("choices");
              triggerBurst();
            }}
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

      {screen === "choices" && (
        <section className="choice-screen fade-in">
          <p className="party-kicker">🎉 CELEBRATE &amp; PICK YOUR SURPRISE 🧸🥂</p>
          <h1>CHOOSE YOUR GIFT</h1>
          <div className="gift-grid">
            <button className="gift" onClick={() => choose("cake")}>
              <span className="gift-art cake">🎂</span><span>CAKE</span>
            </button>
            <button className="gift" onClick={() => choose("message")}>
              <span className="gift-art envelope-icon">💌</span><span>MESSAGE</span>
            </button>
            <button className="gift" onClick={() => choose("flower")}>
              <span className="gift-art flower-icon">💐</span><span>FLOWER</span>
            </button>
          </div>
        </section>
      )}

      {screen === "cake" && !cakeReady && (
        <CakeIntro onDone={() => setCakeReady(true)} onBack={() => setScreen("choices")} />
      )}

      {screen === "cake" && cakeReady && (
        <section className="cake-screen fade-in">
          <div className="birthday-panel">
            <p className="script-heading">{CONFIG.birthdayLine}</p>
            <CakeScene />
            <p className="wish">{CONFIG.shortWish}</p>
            <button className="text-button" onClick={() => setScreen("choices")}>← back to gifts</button>
          </div>
          <div className="photo-strip">
            {CONFIG.photos.map((src, i) => <div className="polaroid" key={src}><img src={src} onError={hideBrokenImage} alt={`Memory ${i + 1}`} /></div>)}
            <p className="strip-caption">little moments, big memories ♡</p>
          </div>
        </section>
      )}

      {screen === "message" && (
        <section className="message-screen fade-in">
          {!opened ? (
            <>
              <button className="big-envelope" onClick={() => setOpened(true)} aria-label="Open letter">
                <span className="big-flap" /><span className="big-seal">♥</span>
              </button>
              <p className="tap-hint">tap to open your letter</p>
            </>
          ) : (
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
          )}
          <button className="text-button back-message" onClick={() => setScreen("choices")}>← back to gifts</button>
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
          <button className="text-button" onClick={() => setScreen("choices")}>← back to gifts</button>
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

function CakeIntro({ onDone, onBack }) {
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
        <button className="text-button" onClick={onBack}>← back to gifts</button>
        <button className="text-button" onClick={onDone}>open cake page →</button>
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