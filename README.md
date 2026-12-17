# Rivet — multi-vertical marketing landing

Single-page React + TypeScript + Tailwind site for a marketing collective that ships campaigns across categories (CPG, SaaS, fashion, health, fintech, and more).

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- Motion + GSAP
- React Bits animations (`BlurText`, `RotatingText`, `ScrollVelocity`, `Magnet`, `ClickSpark`, `AnimatedContent`, `TrueFocus`, `CountUp`, `Noise`)

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Docker (port 3847)

```bash
docker compose up --build -d
```

Open [http://localhost:3847](http://localhost:3847).

Stop:

```bash
docker compose down
```
