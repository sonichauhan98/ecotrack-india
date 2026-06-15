@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Plus Jakarta Sans", "Inter", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

  /* Custom Color Palette (Ocean Theme - Purely Blue and White, NO greens) */
  --color-primary: #0077B6;
  --color-secondary: #90E0EF;
  --color-accent: #ADE8F4;
  --color-card-bg: #F0F8FF;
  --color-dark-bg: #03045E;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes flame-flicker {
  0% { transform: scaleY(0.9) rotate(-2deg); opacity: 0.9; }
  50% { transform: scaleY(1.1) rotate(2deg); opacity: 1; }
  100% { transform: scaleY(0.95) rotate(-1deg); opacity: 0.95; }
}

@keyframes draw-graph {
  to { stroke-dashoffset: 0; }
}

@keyframes rotate-sparkle {
  0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
  50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.15); }
  100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.8; filter: drop-shadow(0 0 2px #0077B6); }
  50% { opacity: 1; filter: drop-shadow(0 0 10px #0077B6); }
}

@keyframes fall-confetti {
  0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
}

@keyframes fade-slide-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes badge-glow-ring {
  0% { box-shadow: 0 0 5px rgba(0, 119, 182, 0.2); }
  100% { box-shadow: 0 0 20px #0077B6; }
}

.animate-float {
  animation: float 4s infinite ease-in-out;
}

.animate-flame {
  animation: flame-flicker 1.5s infinite ease-in-out alternate;
  transform-origin: bottom center;
}

.animate-sparkle {
  animation: rotate-sparkle 8s infinite linear;
}

.animate-pulse-glow {
  animation: pulse-glow 2s infinite ease-in-out;
}

.animate-fade-slide-in {
  animation: fade-slide-in 0.4s ease-out forwards;
}

.animate-badge-glow {
  animation: badge-glow-ring 2.5s infinite alternate;
}

.confetti-piece {
  position: absolute;
  width: 8px;
  height: 12px;
  opacity: 0.85;
  top: -20px;
  animation: fall-confetti 4s infinite linear;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #ADE8F4;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #90E0EF;
}

/* Rounded Cards with Soft modern Banking Shadow */
.premium-card {
  background-color: #F0F8FF;
  border: 1px solid rgba(144, 224, 239, 0.35);
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(0, 119, 182, 0.04);
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
}

.premium-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0, 119, 182, 0.1);
}

/* Rounded Cards for Dark Mode if enabled */
.dark .premium-card {
  background-color: #111A2E;
  border: 1px solid rgba(0, 180, 216, 0.2);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.45);
}

.dark .premium-card:hover {
  box-shadow: 0 16px 45px rgba(0, 150, 199, 0.15);
}

.pill-button {
  border-radius: 50px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.pill-button:active {
  transform: scale(0.95);
}
