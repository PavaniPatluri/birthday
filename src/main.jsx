import React, { useState } from "react";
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

  const triggerBurst = () => setBurstKey((k) => k + 1);

  const choose = (gift) => {
    setScreen(gift);
    setOpened(false);
    triggerBurst();
  };

  return (
    <main className="app-shell">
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

      {screen === "cake" && (
        <section className="cake-screen fade-in">
          <div className="birthday-panel">
            <p className="script-heading">{CONFIG.birthdayLine}</p>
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

function hideBrokenImage(event) {
  event.currentTarget.style.display = "none";
}

createRoot(document.getElementById("root")).render(<App />);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}