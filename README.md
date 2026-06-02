# Next-Gen Student Learning Dashboard

A high-fidelity, performance-optimized, dark-only student learning dashboard prototype engineered to present responsive course tracking metrics with zero layout shifts.

## 📝 Description

This dashboard securely bridges a real-time cloud database with a fluid, hardware-accelerated grid interface. By combining Next.js Server Components with isolated interactive layout blocks, the application achieves instantaneous server-side data compilation while driving seamless, tactile micro-interactions on the client side.

## ✨ Key Features

- **🗄️ Supabase Sync** — Real-time tracking of course metrics, progress, and keys mapped dynamically from a Postgres database.
- **⚡ Zero-Secret SSR** — Telemetry pipeline executed entirely on the server via Next.js Server Components for bulletproof data protection.
- **🎨 Animated Bento Layout** — Fluid, hardware-accelerated grid using Framer Motion spring physics with absolute zero layout shift (CLS).
- **🛡️ Failure-Resilient Pipeline** — Graceful custom structural skeletons (`loading.tsx`) and human-friendly retry boundaries (`error.tsx`).

## 🛠️ Tech Stack & Key Versions

- ▲ **Next.js** (v16.2.7 - App Router)
- 🟩 **Supabase** (v2.106.2)
- 🌬️ **Tailwind CSS** (v3.6.0 Configured)
- ✨ **Framer Motion** (v12.40.0 Engine)
- 📘 **TypeScript** (Strict Production Compilation)

## 📁 Project Structure

```text
.
├── app/
│   ├── error.tsx          # Custom human-friendly error boundary & retry state
│   ├── layout.tsx         # Shared shell layout mapping standard sidebar grids
│   ├── loading.tsx        # High-fidelity layout matching skeleton structures
│   └── page.tsx           # Server Component: Securely handles initial data fetch
├── components/
│   ├── BentoGrid.tsx      # Client Container: Coordinates staggered load timelines
│   ├── CourseCard.tsx     # Client Component: Custom spring states & ambient glow
│   └── Sidebar.tsx        # Client Nav: Dynamic active markers with layoutId
├── lib/
│   ├── supabase.ts        # Secure Supabase stateless instance initialization
│   └── utils.ts           # Conflicting styling resolver utilities
└── types/
    └── database.ts        # Typed system contracts mapping entity models



```
## ⚡ Quick Start
```

# 1. Clone the repository
git clone https://github.com/adeedkhann/assignment.git

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```
## 🧠 Architectural Choices & Engineering Decisions
1. Server vs. Client Component Split
To ensure maximum security and avoid exposing sensitive database keys, data fetching is entirely decoupled from the client layer.

app/page.tsx (Server Component): Performs direct async operations with the Supabase PostgreSQL client during request time, enforcing strict server-side rendering (SSR).

components/BentoGrid.tsx & CourseCard.tsx (Client Components): Stripped of state orchestration logic, receiving strict serialized array data props purely to execute Framer Motion staggers and high-fidelity micro-interactions.

2. Semantic Integrity (Eliminating "Div Soup")
The layout strictly avoids generic nesting structures. Layout roots are explicitly declared as <main>, individual telemetry sub-modules as <section>, dynamic list elements as <article>, and shell navigations as <nav>. This optimizes DOM accessibility and strictly fulfills production performance criteria.

## 🚀 Critical Deployment Challenges Faced
- **🛑 The Bug:** Production Type Compilation Failures (npm run build)
During automated deployment stages, the deployment worker crashed with multiple strict compiler flags (Next.js build worker exited with code: 1).

### The Root Cause:
When defining Framer Motion animation configurations outside the component scope as plain variables (e.g., const tileHoverTransition = { type: 'spring' };), TypeScript inferred the properties implicitly as generic, loose objects where the nested type evaluated to a broad string. During rigid typing checks, the compiler rejected it because Framer Motion's internal specifications demand strict union type contracts (AnimationGeneratorType | undefined matching exactly "spring" | "tween" | "inertia").

```
Type error: Type '{ type: string; stiffness: number; ... }' is not assignable to type 'Transition<any>'.
Types of property 'type' are incompatible.
Type 'string' is not assignable to type 'AnimationGeneratorType | undefined'.
```
### The Resolution:
The architecture was refactored by appending TypeScript literal type assertions (as const) to the tail of all external variant and transition schemas. This explicit typing locked the properties into rigid, read-only constant values:

```
const tileHoverTransition = { 
  type: 'spring', 
  stiffness: 300, 
  damping: 20 
} as const; //  Fixed strict type inference to resolve deployment failure.
```

## 🛠️ Development Setup

### Node.js / JavaScript
1. Install Node.js (v18+ recommended)
2. Install dependencies: `npm install` (or `yarn` / `pnpm install` / `bun install`)
3. Start the dev server: see the **Quick Start** above
