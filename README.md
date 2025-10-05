# ⚡ ChargeIndia Frontend - AI-Powered EV Battery Safety Dashboard

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chart.js&logoColor=white)

**Real-time AI-powered dashboard for EV battery health monitoring and safety optimization**

[🚀 Live Demo](#demo-screenshots) • [📖 Documentation](#installation-and-setup) • [🎨 Design System](#design-philosophy) • [🔧 Setup](#installation-and-setup)

</div>

---

## 📋 Project Overview

**ChargeIndia Frontend** is the vehicle-facing dashboard interface for an intelligent EV Battery Safety Management System. Built with modern React architecture and a sleek cyberpunk aesthetic, it delivers real-time insights into battery health, anomaly detection, and AI-driven safety recommendations.

### 🎯 Mission
Transform EV battery management through:
- **Real-time Safety Monitoring** - Instant detection of voltage, temperature, and charging anomalies
- **Predictive Health Analytics** - AI-powered Battery Health Index (BHI) calculations
- **Intelligent Recommendations** - Reinforcement Learning-driven advisory system
- **Proactive Risk Management** - Advanced classification and alert systems

### 🔬 Core Technology
Powered by machine learning models trained on NASA and NREL datasets, providing production-ready battery safety insights for electric vehicle owners and fleet managers.

---

## ✨ Key Features

### 🔋 **Battery Health Monitoring**
- **Real-time BHI Gauge** - Interactive circular gauge with status-based glow effects
- **Health Metrics Display** - Battery percentage, cycles, capacity, and warranty tracking
- **Trend Analysis** - Historical health data visualization with animated charts
- **Predictive Insights** - AI-powered degradation forecasting

### 🚨 **Anomaly Detection System**
- **Real-time Alert Cards** - Voltage, temperature, and charging issue detection
- **Risk Classification** - Smart categorization (Low/Medium/High) with color-coded indicators
- **Anomaly Timeline** - Historical anomaly tracking with detailed event logs
- **Push Notifications** - Instant alerts for critical battery conditions

### 🤖 **AI-Powered Advisory Panel**
- **RL-driven Recommendations** - Reinforcement Learning-based optimization suggestions
- **Actionable Insights** - Personalized battery management guidance
- **Safety Reminders** - Proactive maintenance and usage recommendations
- **Adaptive Learning** - System learns from user behavior patterns

### 🚗 **Vehicle Owner Dashboard**
- **Charging Station Map** - Nearby station locator with real-time availability
- **Environmental Impact** - CO₂ savings tracking and visualization
- **Charging Mode Control** - Smart Eco/Fast charging mode switching
- **Battery Warranty** - Real-time warranty status and coverage tracking
- **Power Consumption** - Detailed energy usage breakdown and analytics

### 🎨 **Enhanced User Experience**
- **Micro-animations** - Smooth hover effects, count-up animations, and page transitions
- **Interactive Gauges** - Status-based glow effects and real-time value updates
- **Responsive Design** - Optimized for desktop, tablet, and in-vehicle displays
- **Dark Theme** - Easy-on-eyes cyberpunk aesthetic for extended dashboard use

---

## 🛠️ Tech Stack

### **Frontend Framework**
- **React 18+** - Modern hooks-based architecture with TypeScript
- **Next.js 14** - Full-stack framework with app router and SSR capabilities
- **TypeScript** - Type-safe development with strict configurations

### **Styling & UI**
- **Tailwind CSS** - Utility-first CSS framework with custom design system
- **Custom CSS** - Cyberpunk theme with glassmorphism effects and neon accents
- **DM Sans Typography** - Professional font hierarchy (400 Regular, 700 Bold)
- **Shadcn/ui Components** - Accessible, customizable UI component library

### **Data Visualization**
- **Recharts** - Responsive chart library for battery analytics
- **Custom Gauges** - SVG-based circular gauges with animation support
- **Real-time Updates** - WebSocket integration for live data streaming

### **State Management**
- **React Hooks** - Modern state management with useContext and useReducer
- **Custom Hooks** - Reusable logic for count-up animations and WebSocket connections
- **Real-time Data** - Efficient state updates for live battery monitoring

### **Development Tools**
- **Vite** - Fast build tool with hot module replacement
- **ESLint & Prettier** - Code quality and formatting standards
- **PostCSS** - Advanced CSS processing with Tailwind integration

---

## 🚀 Installation and Setup

### **Prerequisites**
- Node.js 18+ 
- npm or yarn package manager
- Git for version control

### **Quick Start**

\`\`\`bash
# Clone the repository
git clone https://github.com/notcaliper/ChargeIndia.git
cd ChargeIndia/frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
\`\`\`

### **Run Mock WebSocket Server**

The mock server simulates real-time battery data with scripted scenarios:

\`\`\`bash
node scripts/mock-ws-server.js
\`\`\`

### **Environment Configuration**

Create a `.env.local` file in the frontend directory:

\`\`\`env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8080

# Google Maps (for charging stations)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key

# Environment
NODE_ENV=development
\`\`\`

### **Available Scripts**

\`\`\`bash
# Development
npm run dev          # Start development server with hot reload
npm run build        # Build production bundle
npm run start        # Start production server
npm run lint         # Run ESLint code analysis
npm run type-check   # TypeScript type checking
\`\`\`

### **Production Deployment**

\`\`\`bash
# Build for production
npm run build

# Start production server
npm start

# Or deploy to Vercel/Netlify
npm run build && npm run export
\`\`\`

---

## 🏗️ Frontend Architecture

\`\`\`
frontend/
├── app/                          # Next.js app router pages
│   ├── alerts/                   # Alert management interface
│   ├── battery-details/          # Detailed battery analytics
│   ├── home/                     # Main dashboard
│   ├── recommendations/          # AI advisory panel
│   ├── layout.tsx               # Root layout with navigation
│   └── globals.css              # Global styles and animations
├── components/                   # Reusable UI components
│   ├── ui/                      # Base UI components (shadcn/ui)
│   ├── battery-health-gauge.tsx # Interactive BHI gauge
│   ├── battery-status-card.tsx  # Main battery display
│   ├── alerts-panel.tsx         # Alert management
│   ├── anomaly-timeline.tsx     # Historical anomaly view
│   ├── metrics-grid.tsx         # Key performance indicators
│   ├── charging-stations-map.tsx # Station locator
│   └── page-transition.tsx      # Smooth page animations
├── hooks/                       # Custom React hooks
│   ├── use-count-up.ts         # Animated number transitions
│   ├── use-websocket.ts        # Real-time data connection
│   └── use-mobile.ts           # Responsive design utilities
├── lib/                        # Utility functions
│   └── utils.ts               # Common helpers and type definitions
├── public/                     # Static assets
│   └── placeholder-*.{png,svg} # Demo images and icons
└── styles/                     # Additional styling
    └── globals.css            # Extended theme definitions
\`\`\`

### **Integration Architecture**
- **API-Ready Structure** - Modular components designed for easy backend integration
- **WebSocket Support** - Real-time data streaming for live battery monitoring
- **Environment Configuration** - Flexible setup for development, staging, and production
- **Responsive Design** - Adaptive layouts for desktop, tablet, and in-vehicle displays

---

## 🎨 Design Philosophy

### **Cyberpunk Aesthetic**
Our design language embraces a futuristic, high-tech aesthetic perfect for EV dashboard interfaces:

- **Dark Foundation** - Deep blacks and grays reduce eye strain during extended use
- **Neon Accents** - Electric green (#00ff41) highlights for critical information
- **Glass Panels** - Subtle transparency effects with backdrop blur for depth
- **Animated Interactions** - Smooth micro-animations enhance user feedback

### **Color Palette**
\`\`\`css
/* Primary Colors */
--background: 220 6% 4%;           /* Deep black */
--foreground: 120 100% 50%;        /* Electric green */
--accent: 142 76% 36%;             /* Forest green */
--muted: 215 28% 17%;              /* Dark gray */

/* Status Colors */
--success: 142 76% 36%;            /* Healthy green */
--warning: 48 96% 53%;             /* Alert amber */
--critical: 0 84% 60%;             /* Danger red */
\`\`\`

### **Typography Hierarchy**
- **DM Sans Regular (400)** - Body text, labels, and descriptions
- **DM Sans Bold (700)** - Headings, metrics, and emphasis
- **Monospace** - Technical data, codes, and timestamps

### **Interaction Principles**
- **Immediate Feedback** - Hover states and click animations
- **Progressive Disclosure** - Information revealed based on user needs
- **Consistent Motion** - Unified timing and easing across all animations
- **Accessibility First** - WCAG-compliant contrast ratios and keyboard navigation

---

## 📸 Demo Screenshots

### 🏠 **Main Dashboard**
*Real-time battery overview with key metrics and status indicators*

![Dashboard Preview](./public/placeholder.svg)

### 🔋 **Battery Details**
*Comprehensive health analytics with interactive gauges and trend charts*

![Battery Details](./public/placeholder.svg)

### 🚨 **Alerts Management**
*Real-time anomaly detection with risk classification and action items*

![Alerts Panel](./public/placeholder.svg)

### 🤖 **AI Recommendations**
*Intelligent advisory system with personalized optimization suggestions*

![Recommendations](./public/placeholder.svg)

### 🗺️ **Charging Stations**
*Interactive map with nearby station locations and real-time availability*

![Charging Map](./public/placeholder.svg)

---

## 👥 Team and Contributions

### **Team Ohm** ⚡

**Vision**: Revolutionizing EV battery safety through intelligent, user-centered design and cutting-edge AI technology.

**Core Contributors**:
- **Frontend Architecture** - React/TypeScript dashboard development
- **UI/UX Design** - Cyberpunk aesthetic and interaction design  
- **Data Visualization** - Interactive charts and real-time displays
- **Animation System** - Micro-interactions and smooth transitions
- **Integration** - Backend API connectivity and WebSocket implementation

### **Contributing Guidelines**

We welcome contributions! Please follow our development standards:

\`\`\`bash
# Fork the repository
git fork https://github.com/notcaliper/ChargeIndia

# Create feature branch
git checkout -b feature/amazing-feature

# Make changes with proper TypeScript types
# Follow our ESLint and Prettier configurations

# Test your changes
npm run type-check
npm run lint

# Submit pull request with detailed description
\`\`\`

**Code Standards**:
- TypeScript strict mode enabled
- Component-based architecture with reusable hooks
- Accessibility-first design (WCAG 2.1 AA)
- Performance optimization for real-time data
- Comprehensive error handling and loading states

---

## 🔮 Future Improvements

### **Phase 2: Advanced Analytics**
- **Predictive Maintenance** - ML-powered failure prediction with maintenance scheduling
- **Fleet Management** - Multi-vehicle dashboard for commercial operators
- **Historical Analysis** - Deep-dive analytics with exportable reports
- **Custom Alerts** - User-configurable thresholds and notification preferences

### **Phase 3: Platform Expansion**
- **Mobile App** - React Native companion for on-the-go monitoring
- **Embedded Systems** - Optimized interface for in-vehicle infotainment systems
- **Voice Interface** - Hands-free interaction for driving scenarios
- **Augmented Reality** - AR overlays for physical battery inspection

### **Phase 4: AI Enhancement**
- **Adaptive UI** - Interface that learns and adapts to user preferences
- **Natural Language** - Conversational AI for complex queries and insights
- **Federated Learning** - Privacy-preserving ML model improvements
- **Edge Computing** - Real-time processing for autonomous vehicle integration

### **Technical Roadmap**
- **Performance Optimization** - Bundle splitting and lazy loading for faster initial loads
- **Offline Support** - Progressive Web App capabilities with offline data caching
- **Multi-language** - Internationalization for global EV market deployment
- **Advanced Security** - Enhanced authentication and data encryption

---

## 📄 License and Acknowledgements

### **License**
This project is licensed under the **MIT License** - see the [LICENSE](./LICENSE) file for details.

\`\`\`
MIT License

Copyright (c) 2024 Team Ohm - ChargeIndia

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
\`\`\`

### **Data Sources & Acknowledgements**

**Special Thanks**:
- **NASA** - Battery research datasets and thermal modeling data
- **NREL (National Renewable Energy Laboratory)** - EV battery performance datasets
- **Battery University** - Educational resources and best practices
- **Open Source Community** - React, Tailwind CSS, and visualization libraries

**Datasets Used**:
- NASA Battery Dataset - Lithium-ion battery aging and degradation patterns
- NREL Fleet DNA - Real-world EV usage and charging behavior data
- Synthetic Data Generation - AI-augmented datasets for comprehensive testing

### **Technology Credits**
- **React Team** - Revolutionary frontend framework
- **Vercel** - Next.js development and deployment platform
- **Tailwind Labs** - Utility-first CSS framework
- **Shadcn** - Beautiful and accessible component library
- **Recharts Team** - Composable charting library

---

<div align="center">

### 🚗⚡ **Ready to revolutionize EV battery safety?**

[**Get Started**](#installation-and-setup) • [**View Demo**](#demo-screenshots) • [**Join the Team**](#team-and-contributions)

**Built with ❤️ by Team Ohm for the future of sustainable transportation**

---

*ChargeIndia Frontend - Where AI meets automotive innovation* 🌟

</div>
- Accent Colors:
  - Neon Green: `#22c55e` (nominal status)
  - Amber: `#f59e0b` (warning status)
  - Red: `#ef4444` (critical status)
  - Blue: `#3b82f6` (advisory accents)
  - Purple: `#a78bfa` (secondary accents)
- Typography: Geist Sans for UI, Geist Mono for metrics/logs
- Effects: Subtle neon glows on critical elements

## BHI Calculation

The Battery Health Index is calculated using:

\`\`\`
BHI = clamp(100 - (0.5*temp_norm + 0.3*voltage_drift_norm + 0.2*(100-soc_norm)), 0, 100)
\`\`\`

Where:
- `temp_norm`: Normalized temperature deviation from optimal range
- `voltage_drift_norm`: Normalized voltage deviation from nominal 52V
- `soc_norm`: State of charge percentage

## Acceptance Criteria

- [x] Desktop-only dashboard at 1440px width
- [x] BHI gauge displays numeric percentage, timestamp, and color zones
- [x] Anomaly detection list shows up to 6 recent events
- [x] Risk chips display correct counts by severity
- [x] Alerts panel shows top 5 alerts with critical banner for high severity
- [x] Advisory panel shows recommendation text, confidence, and Apply button
- [x] Actionable insights card displays up to 3 suggestions
- [x] Real-time updates every ~2s via WebSocket
- [x] All six mandatory features implemented
- [x] No extra/optional features added
- [x] Mock WebSocket server included
- [x] WCAG AA compliant contrast ratios

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx              # Main dashboard page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles with cyberpunk theme
├── components/
│   ├── battery-health-gauge.tsx
│   ├── anomaly-list.tsx
│   ├── risk-chips.tsx
│   ├── alerts-panel.tsx
│   ├── advisory-card.tsx
│   └── actionable-insights.tsx
├── hooks/
│   └── use-websocket.ts      # WebSocket client hook
├── scripts/
│   └── mock-ws-server.js     # Mock WebSocket server
└── README.md
\`\`\`

## Demo Scenarios

The mock server automatically cycles through scenarios:

1. **Normal Operation** (0-15s): Gradual drift in temperature, voltage, and SOC
2. **Temperature Spike** (~15s): Rapid temperature increase triggering high-severity alert
3. **Voltage Drop** (~25s): Voltage drops below threshold triggering critical alert
4. **Recovery** (30s+): System returns to normal operation

## Accessibility

- WCAG AA compliant contrast ratios for all text
- ARIA roles and labels for dynamic elements
- `role="status"` and `aria-live="polite"` for BHI gauge
- `role="alert"` and `aria-live="assertive"` for critical banners
- Keyboard operable buttons with focus states
- Screen reader friendly labels

## License

MIT
