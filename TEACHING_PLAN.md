# React Electrical System - Teaching Architecture Plan

## 🏗️ Project Overview
Teaching React concepts through an interactive electrical building system where interns learn by building room-by-room.

## 📚 Teaching Progression (5 Weeks)

---

## **Week 1: Local State - Individual Room Control**

### Concept: Each room has its own light switch (useState)
**Electrical Metaphor:** Room 1A has a switch that controls only its bulb

### What Interns Learn:
- `useState` hook
- Event handlers
- Conditional rendering
- Component structure

### Code They'll Write:
```tsx
// Room.tsx
import { useState } from 'react';
import { FaLightbulb } from 'react-icons/fa';

function Room({ roomNumber }: { roomNumber: string }) {
  const [isLightOn, setIsLightOn] = useState(false);

  return (
    <div className="room">
      <h3>Room {roomNumber}</h3>
      <FaLightbulb
        className={isLightOn ? 'bulb-on' : 'bulb-off'}
        size={50}
      />
      <button onClick={() => setIsLightOn(!isLightOn)}>
        {isLightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <p>Light is: {isLightOn ? '💡 ON' : '⚫ OFF'}</p>
    </div>
  );
}
```

### Interactive Demo:
- Click button → Light toggles
- State stays within the room component
- Multiple rooms don't affect each other

### Key Takeaways:
✅ State is local to the component
✅ Each room manages its own state
✅ Re-render happens only in that component

---

## **Week 2: Prop Drilling - Floor Distribution Panel**

### Concept: Main power flows through floors to rooms (props passing)
**Electrical Metaphor:** Master panel → Floor panel → Room switches

### What Interns Learn:
- Props passing
- Parent-child communication
- Data flow (one-way)
- Component composition

### Code They'll Write:
```tsx
// Building.tsx
function Building() {
  const [mainPowerOn, setMainPowerOn] = useState(true);

  return (
    <div className="building">
      <MainPanel
        powerOn={mainPowerOn}
        onToggle={() => setMainPowerOn(!mainPowerOn)}
      />
      <Floor floorNumber={1} hasPower={mainPowerOn} />
      <Floor floorNumber={2} hasPower={mainPowerOn} />
    </div>
  );
}

// Floor.tsx
function Floor({ floorNumber, hasPower }: { floorNumber: number, hasPower: boolean }) {
  return (
    <div className="floor">
      <h2>Floor {floorNumber}</h2>
      {hasPower ? '⚡ Power Available' : '❌ No Power'}
      <Room roomNumber="A" canOperate={hasPower} />
      <Room roomNumber="B" canOperate={hasPower} />
    </div>
  );
}

// Room.tsx (modified)
function Room({ roomNumber, canOperate }: { roomNumber: string, canOperate: boolean }) {
  const [isLightOn, setIsLightOn] = useState(false);

  return (
    <div className="room">
      <h3>Room {roomNumber}</h3>
      <FaLightbulb
        className={isLightOn && canOperate ? 'bulb-on' : 'bulb-off'}
        size={50}
      />
      <button
        onClick={() => setIsLightOn(!isLightOn)}
        disabled={!canOperate}
      >
        {isLightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
    </div>
  );
}
```

### Interactive Demo:
- Toggle main panel → All floors lose/gain power
- Visual flow: Building → Floor → Room
- Rooms can't turn on without floor power

### Key Takeaways:
✅ Props flow downward (parent → child)
✅ Drilling props through multiple levels
✅ Child components depend on parent state
✅ **Problem introduced:** Deep nesting gets messy!

---

## **Week 3: Side Effects - Motion Sensors & Power Monitoring**

### Concept: Automatic actions triggered by events (useEffect)
**Electrical Metaphor:** Motion sensors auto-turn lights + Power meter tracks usage

### What Interns Learn:
- `useEffect` hook
- Dependencies array
- Cleanup functions
- Async operations
- Effect timing (mount/update/unmount)

### Code They'll Write:
```tsx
// RoomWithMotionSensor.tsx
function RoomWithMotionSensor({ roomNumber }: { roomNumber: string }) {
  const [isLightOn, setIsLightOn] = useState(false);
  const [motionDetected, setMotionDetected] = useState(false);

  // Side Effect 1: Auto-turn on light when motion detected
  useEffect(() => {
    if (motionDetected) {
      setIsLightOn(true);

      // Auto turn off after 5 seconds (cleanup simulation)
      const timer = setTimeout(() => {
        setIsLightOn(false);
        setMotionDetected(false);
      }, 5000);

      // Cleanup: Clear timer if component unmounts
      return () => clearTimeout(timer);
    }
  }, [motionDetected]);

  return (
    <div className="room">
      <h3>Room {roomNumber} (Motion Sensor)</h3>
      <FaLightbulb className={isLightOn ? 'bulb-on' : 'bulb-off'} size={50} />
      <button onClick={() => setMotionDetected(true)}>
        🚶 Simulate Motion
      </button>
      {motionDetected && <p>⚠️ Motion detected! Auto ON for 5s</p>}
    </div>
  );
}

// PowerMeter.tsx
function PowerMeter({ rooms }: { rooms: Array<{ id: string, isOn: boolean }> }) {
  const [totalUsage, setTotalUsage] = useState(0);
  const [usageHistory, setUsageHistory] = useState<number[]>([]);

  // Side Effect 2: Calculate power usage when rooms change
  useEffect(() => {
    const activeRooms = rooms.filter(room => room.isOn).length;
    const usage = activeRooms * 60; // 60W per room
    setTotalUsage(usage);

    // Log usage history every second
    const interval = setInterval(() => {
      setUsageHistory(prev => [...prev, usage].slice(-10)); // Keep last 10
    }, 1000);

    return () => clearInterval(interval);
  }, [rooms]);

  return (
    <div className="power-meter">
      <h3>⚡ Power Consumption</h3>
      <p>Current: {totalUsage}W</p>
      <div className="history">
        {usageHistory.map((w, i) => (
          <span key={i}>{w}W </span>
        ))}
      </div>
    </div>
  );
}
```

### Interactive Demo:
- Click "Simulate Motion" → Light auto-turns ON → Auto OFF after 5s
- Turn on multiple rooms → Power meter updates in real-time
- Unmount component → Cleanup prevents memory leaks

### Key Takeaways:
✅ Effects run **after** render
✅ Dependencies control when effects re-run
✅ Cleanup prevents memory leaks
✅ Perfect for: timers, subscriptions, API calls

---

## **Week 4: DOM Access - Direct Bulb Replacement**

### Concept: Directly manipulating specific bulb without re-render (useRef)
**Electrical Metaphor:** Electrician replaces bulb in Room 2B without touching wiring

### What Interns Learn:
- `useRef` hook
- Direct DOM manipulation
- When to bypass React's rendering
- Difference between state and ref

### Code They'll Write:
```tsx
// RoomWithDirectBulbControl.tsx
function RoomWithDirectBulbControl({ roomNumber }: { roomNumber: string }) {
  const bulbRef = useRef<HTMLDivElement>(null);
  const [bulbColor, setBulbColor] = useState('yellow');

  // Direct DOM manipulation without re-render
  const changeBulbColor = (color: string) => {
    if (bulbRef.current) {
      // Directly change DOM style - no state update needed!
      bulbRef.current.style.color = color;
      bulbRef.current.style.filter = `drop-shadow(0 0 20px ${color})`;
    }
  };

  return (
    <div className="room">
      <h3>Room {roomNumber} - Direct Bulb Control</h3>

      {/* Ref attached to bulb element */}
      <div ref={bulbRef} className="bulb" style={{ color: bulbColor }}>
        <FaLightbulb size={50} />
      </div>

      <div className="bulb-controls">
        <button onClick={() => changeBulbColor('yellow')}>💛 Yellow</button>
        <button onClick={() => changeBulbColor('red')}>❤️ Red</button>
        <button onClick={() => changeBulbColor('blue')}>💙 Blue</button>
        <button onClick={() => changeBulbColor('green')}>💚 Green</button>
      </div>

      <p>📝 Note: Changed via useRef (no re-render!)</p>
    </div>
  );
}

// Example: Auto-focus on input field
function BulbWattageInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus input when component mounts
    inputRef.current?.focus();
  }, []);

  return (
    <div>
      <label>Bulb Wattage:</label>
      <input ref={inputRef} type="number" placeholder="Enter watts" />
    </div>
  );
}
```

### Interactive Demo:
- Click color buttons → Bulb changes instantly
- No React re-render (check with React DevTools)
- Compare: Change via `useState` vs `useRef`

### Key Takeaways:
✅ `useRef` persists across renders
✅ Changing `.current` doesn't trigger re-render
✅ Use for: DOM access, storing mutable values
✅ **When to use:** Animations, focus management, third-party libs

---

## **Week 5: Global State - Master Circuit Breaker**

### Concept: Centralized control for entire building (Context API)
**Electrical Metaphor:** Main circuit breaker controls all floors without prop drilling

### What Interns Learn:
- Context API
- `createContext`, `useContext`
- Provider pattern
- Solving prop drilling
- Global state management

### Code They'll Write:
```tsx
// PowerContext.tsx
import { createContext, useContext, useState, ReactNode } from 'react';

interface PowerContextType {
  mainPowerOn: boolean;
  toggleMainPower: () => void;
  emergencyMode: boolean;
  setEmergencyMode: (mode: boolean) => void;
}

const PowerContext = createContext<PowerContextType | undefined>(undefined);

// Custom hook for consuming context
export function usePower() {
  const context = useContext(PowerContext);
  if (!context) {
    throw new Error('usePower must be used within PowerProvider');
  }
  return context;
}

// Provider component
export function PowerProvider({ children }: { children: ReactNode }) {
  const [mainPowerOn, setMainPowerOn] = useState(true);
  const [emergencyMode, setEmergencyMode] = useState(false);

  const toggleMainPower = () => setMainPowerOn(!mainPowerOn);

  return (
    <PowerContext.Provider
      value={{ mainPowerOn, toggleMainPower, emergencyMode, setEmergencyMode }}
    >
      {children}
    </PowerContext.Provider>
  );
}

// App.tsx - Wrap entire app
function App() {
  return (
    <PowerProvider>
      <Building />
    </PowerProvider>
  );
}

// Room.tsx - Access context directly (no props!)
function Room({ roomNumber }: { roomNumber: string }) {
  const { mainPowerOn, emergencyMode } = usePower(); // ✨ No prop drilling!
  const [isLightOn, setIsLightOn] = useState(false);

  const canOperate = mainPowerOn && !emergencyMode;

  return (
    <div className="room">
      <h3>Room {roomNumber}</h3>
      <FaLightbulb
        className={isLightOn && canOperate ? 'bulb-on' : 'bulb-off'}
        size={50}
      />
      <button onClick={() => setIsLightOn(!isLightOn)} disabled={!canOperate}>
        Toggle Light
      </button>
      {emergencyMode && <p>🚨 Emergency Mode Active!</p>}
    </div>
  );
}

// CircuitBreaker.tsx - Control panel
function CircuitBreaker() {
  const { mainPowerOn, toggleMainPower, emergencyMode, setEmergencyMode } = usePower();

  return (
    <div className="circuit-breaker">
      <h2>🔌 Main Circuit Breaker</h2>
      <button onClick={toggleMainPower}>
        {mainPowerOn ? '⚡ Power ON' : '❌ Power OFF'}
      </button>
      <button onClick={() => setEmergencyMode(!emergencyMode)}>
        {emergencyMode ? '🚨 Emergency ON' : '✅ Normal Mode'}
      </button>
    </div>
  );
}
```

### Interactive Demo:
- Toggle main breaker → ALL rooms update instantly
- Emergency mode → Red lights across entire building
- No prop drilling through Floor components!

### Key Takeaways:
✅ Context provides global state access
✅ Any component can read/write without props
✅ Solves deep prop drilling problem
✅ **Trade-off:** Can cause unnecessary re-renders (teach optimization later)

---

## 🎨 Visual Architecture (React Flow)

### Building Diagram:
```
┌─────────────────────────────────────────┐
│     Main Circuit Breaker (Context)      │
│         [ON/OFF] [Emergency]            │
└─────────────┬───────────────────────────┘
              │
      ┌───────┴───────┐
      │               │
  ┌───▼───┐       ┌───▼───┐
  │Floor 1│       │Floor 2│
  └───┬───┘       └───┬───┘
      │               │
  ┌───┼───┐       ┌───┼───┐
  │   │   │       │   │   │
┌─▼─┐ │ ┌─▼─┐   ┌─▼─┐ │ ┌─▼─┐
│1A │ │ │1B │   │2A │ │ │2B │
└───┘ │ └───┘   └───┘ │ └───┘
      │               │
  ┌───▼───┐       ┌───▼───┐
  │Motion │       │Direct │
  │Sensor │       │  DOM  │
  └───────┘       └───────┘
```

### React Flow Implementation:
```tsx
import ReactFlow, { Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';

const nodes: Node[] = [
  { id: 'breaker', data: { label: 'Circuit Breaker' }, position: { x: 250, y: 0 } },
  { id: 'floor1', data: { label: 'Floor 1' }, position: { x: 100, y: 150 } },
  { id: 'floor2', data: { label: 'Floor 2' }, position: { x: 400, y: 150 } },
  { id: 'room1a', data: { label: 'Room 1A' }, position: { x: 50, y: 300 } },
  { id: 'room1b', data: { label: 'Room 1B' }, position: { x: 150, y: 300 } },
];

const edges: Edge[] = [
  { id: 'e1', source: 'breaker', target: 'floor1', animated: true },
  { id: 'e2', source: 'breaker', target: 'floor2', animated: true },
  { id: 'e3', source: 'floor1', target: 'room1a' },
  { id: 'e4', source: 'floor1', target: 'room1b' },
];

function BuildingDiagram() {
  return <ReactFlow nodes={nodes} edges={edges} fitView />;
}
```

---

## 📂 Project Structure

```
/Bulb
├── src/
│   ├── components/
│   │   ├── Week1_LocalState/
│   │   │   ├── Room.tsx
│   │   │   └── README.md (explains useState)
│   │   ├── Week2_PropDrilling/
│   │   │   ├── Building.tsx
│   │   │   ├── Floor.tsx
│   │   │   ├── Room.tsx
│   │   │   └── README.md (explains props)
│   │   ├── Week3_SideEffects/
│   │   │   ├── RoomWithMotionSensor.tsx
│   │   │   ├── PowerMeter.tsx
│   │   │   └── README.md (explains useEffect)
│   │   ├── Week4_DOMAccess/
│   │   │   ├── RoomWithDirectBulbControl.tsx
│   │   │   └── README.md (explains useRef)
│   │   ├── Week5_GlobalState/
│   │   │   ├── PowerContext.tsx
│   │   │   ├── CircuitBreaker.tsx
│   │   │   ├── Room.tsx
│   │   │   └── README.md (explains Context)
│   │   └── shared/
│   │       ├── BuildingDiagram.tsx (React Flow)
│   │       └── PowerMeter.tsx
│   ├── App.tsx (week selector)
│   └── main.tsx
├── public/
└── package.json
```

---

## 🎯 Teaching Strategy

### For Each Week:
1. **Explain Concept** (5 min) - Show electrical metaphor diagram
2. **Live Coding** (20 min) - Build component together
3. **Code Walkthrough** (10 min) - Explain each line
4. **Hands-On Practice** (25 min) - Interns build variation
5. **Q&A + Debugging** (10 min)

### Assessment Ideas:
- **Week 1:** Build a fan component with speed control
- **Week 2:** Add basement floor with water heater
- **Week 3:** Create automatic nightlight (time-based)
- **Week 4:** Color-changing smart bulb
- **Week 5:** Emergency generator backup system

---

## 🚀 Next Steps

1. ✅ Review this teaching plan
2. 🛠️ Set up project with Vite + TypeScript
3. 📦 Install dependencies (React Flow, Shadcn, React Icons)
4. 🎨 Create week-by-week components
5. 📝 Write README for each week
6. 🎬 Build final demo with all concepts integrated

**Ready to start building?** Which week should we implement first?
