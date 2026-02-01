# RTA Smart School Zone Traffic Reduction System

## Overview

An **AI-driven traffic control dashboard** for Dubai's Roads and Transport Authority (RTA) designed to reduce school zone congestion through intelligent automation, real-time monitoring, and human-in-the-loop decision making.

The system combines AI agents, camera-based enforcement (ANPR), smart paid drop-off lanes, and dynamic intervention strategies to optimize traffic flow during peak school hours.

---

## Key Features

### AI Traffic Control Dashboard
- **Live congestion heatmaps** across 21 Dubai school zone communities
- **Real-time camera feed analysis** with ANPR (Automatic Number Plate Recognition)
- **AI agents** that autonomously detect, analyze, and recommend interventions
- **4-phase decision flow**: SENSE → REASON → PLAN → ACT

### Smart Paid Drop-Off Lanes
- Camera-based tolling with automatic Salik/wallet integration
- Dynamic pricing during peak hours (7:30-8:15 AM)
- Real-time capacity tracking and usage analytics
- Discourages roadside drop-offs, encourages carpooling

### AI Enforcement System
- Illegal stopping detection via roadside cameras
- **Automated escalation model**:
  - 1st offense: SMS warning with location evidence
  - Repeat offenses: Automated fines with escalating penalties
- Camera AI continuously learns violation patterns

### Human-in-the-Loop Control
- AI generates recommendations requiring supervisor approval
- Escalation paths at every decision phase
- Trust score tracking for future automation eligibility
- Manual override and modification capabilities

### AI Learning & Expansion
- System learns from historical patterns (e.g., "Mar 2025 - 89% effective")
- Logs every decision for future pattern recognition
- Trust scoring for gradual automation
- Scalable to event venues, stadiums, office zones

---

## Core Interventions

1. **Traffic Police Deployment** - Dispatch officers to critical zones
2. **AI Signal Optimization** - Temporary signal timing adjustments
3. **Dynamic Pricing** - Increase paid lane fees during congestion
4. **Remote Zone Navigation** - Redirect parents via RTA app
5. **Camera Enforcement** - Activate AI illegal-stop detection
6. **Mass Parent Notification** - Educational SMS with alternate times

---

## Real Data

- **21 Dubai Communities** monitored (Al Safa, Al Qusais, Al Barsha, etc.)
- **7,856 - 33,169 students** per zone
- **Congestion Index tracking** (going to school / back from school)
- **Yearly change analysis** for predictive modeling

---

## Technologies

This project is built with:

- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe development
- **React 18** - UI framework with hooks
- **shadcn/ui** - Accessible component library
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Modern icon system
- **React Router** - Client-side routing

---

## Getting Started

### Prerequisites

- Node.js 18+ & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd RTA_Hackathon

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The app will be available at `http://localhost:8080`

---

## Project Structure

```
src/
├── components/
│   ├── ActionCenter/          # Intervention approval & execution
│   ├── BottleneckDetector/    # Congestion detection module
│   ├── InterventionSelector/  # AI intervention options
│   ├── SimulationControl/     # Peak hour simulation triggers
│   ├── LivePulseMap/          # Real-time zone visualization
│   │   ├── CommunityDetailView.tsx
│   │   ├── TrafficVisualization.tsx
│   │   └── hooks/useDragging.ts  # Persistent drag positions
│   ├── AgentReasoningFeed.tsx # AI decision terminal logs
│   ├── DecisionTree.tsx       # 4-phase AI workflow
│   ├── MetricsBar.tsx         # System KPIs
│   └── Header.tsx             # App navigation
├── data/
│   └── mockData.ts            # Dubai community data & AI logic
└── pages/
    └── Index.tsx              # Main dashboard orchestrator
```

---

## Usage

1. **Start in Optimal State** - All zones show blue (congestion index < 10)
2. **Click "Simulate Peak Hour"** - Zones turn red/amber, AI activates
3. **Watch AI Decision Flow** - SENSE → REASON → PLAN → ACT phases
4. **Review Interventions** - 6 AI-generated options with impact analysis
5. **Approve & Execute** - Human-in-the-loop approval required
6. **Monitor Results** - Real-time metrics update after deployment

### Drag & Drop Zones
- Drag zone boxes on the Live Pulse Map
- Positions persist across refreshes via localStorage

### View School Details
- Click any zone to see school-level congestion data
- Peak hour simulation updates school metrics dynamically

---

## AI System Workflow

```
┌─────────────────────────────────────────────────────────┐
│  SENSE: Camera AI detects congestion                    │
│  └─> ANPR: 186 vehicles | 14 illegal stops             │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│  REASON: Analyze patterns & resources                   │
│  └─> Historical match: Mar 2025 (89% effective)        │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│  PLAN: Generate multi-zone intervention                 │
│  └─> Deploy 11 officers + camera enforcement           │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│  ACT: Execute with human approval                       │
│  └─> AWAITING APPROVAL | Trust Score: 87%              │
└─────────────────────────────────────────────────────────┘
```

---

## Deployment

### Via Lovable (Recommended)
1. Open your [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID)
2. Click Share → Publish
3. Your app will be live instantly

### Custom Domain
Navigate to Project > Settings > Domains and click Connect Domain.

[Learn more about custom domains](https://docs.lovable.dev/features/custom-domain#custom-domain)

---

## License

This project was developed for the RTA Hackathon 2026.

---

## Acknowledgments

- **Dubai RTA** for real community congestion data
- **shadcn/ui** for accessible component primitives
- **Lovable** for rapid prototyping platform
