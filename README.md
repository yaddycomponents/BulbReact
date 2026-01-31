# ⚡ React Electrical System - Interactive Teaching Platform

An innovative, visual approach to teaching React concepts using an electrical building system metaphor. Students learn by interacting with a **React Flow** diagram where each room, floor, and circuit represents different React patterns.

## 🎓 Teaching Curriculum

### Week 1: Local State (useState)
**Concept:** Each room has its own light switch
- Components manage independent state
- Click room nodes to toggle lights
- Visual: Single room with self-contained logic

### Week 2: Prop Drilling
**Concept:** Power flows from main breaker → floors → rooms
- One-way data flow visualization
- Animated edges show props flowing down
- Toggle main switch to see cascade effect
- Introduces the "prop drilling problem"

### Week 3: Side Effects (useEffect)
**Concept:** Motion sensors + Power monitoring
- **Motion Sensors:** Lights auto-ON when triggered, auto-OFF after 5s
- **Power Meter:** Tracks real-time consumption across rooms
- Demonstrates cleanup functions and dependency arrays
- Live countdown timers and usage history

### Week 4: DOM Access (useRef)
**Concept:** Direct bulb replacement (no re-render)
- Change bulb colors instantly without state updates
- Direct DOM manipulation visible to students
- Compare: useState (re-renders) vs useRef (no re-render)
- Perfect for animations and third-party integrations

### Week 5: Global State (Context API)
**Concept:** Master circuit breaker controls ALL rooms
- Context Provider wraps all room components
- No prop drilling - rooms access global state directly
- Emergency mode affects entire building
- Solves Week 2's prop drilling problem elegantly

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation
```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 18** | Core framework |
| **TypeScript** | Type safety |
| **Vite** | Fast build tool |
| **React Flow** | Interactive node-based UI (main teaching interface) |
| **Shadcn UI** | Modern component library |
| **Tailwind CSS** | Styling |
| **React Icons** | Electrical icons (bulbs, bolts, etc.) |

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # Shadcn components (Button, Card, Dialog, etc.)
│   ├── nodes/              # React Flow custom nodes
│   │   ├── CircuitBreakerNode.tsx
│   │   ├── FloorNode.tsx
│   │   └── RoomNode.tsx
│   ├── weeks/              # Week-specific teaching components
│   │   ├── week3/          # useEffect components
│   │   ├── week4/          # useRef components
│   │   └── week5/          # Context API components
│   └── shared/
│       ├── BuildingFlow.tsx     # Main React Flow canvas
│       └── CodeDialog.tsx       # Shows code examples
├── lib/
│   └── utils.ts            # Helper functions
└── App.tsx                 # Main app with week tabs
```

## 🎯 Teaching Features

### Interactive Code Examples
- Click any room/component to see the actual React code
- Syntax-highlighted code snippets in dialogs
- Side-by-side visual + code learning

### Visual Data Flow
- Animated edges show prop passing (Week 2)
- Color-coded nodes indicate power status
- Real-time state updates visible on canvas

### Hands-On Experimentation
- Students can toggle switches, trigger motion, change colors
- Immediate visual feedback for every action
- Safe environment to break and learn

## 📚 Learning Outcomes

By completing this curriculum, interns will:

✅ Master `useState` for component-level state
✅ Understand one-way data flow and prop drilling
✅ Handle side effects with `useEffect` (timers, subscriptions)
✅ Use `useRef` for direct DOM access
✅ Implement global state with Context API
✅ Know when to use each pattern

## 🎨 Customization

### Adding New Rooms
Edit `BuildingFlow.tsx` and add nodes:
```tsx
{
  id: 'room3a',
  type: 'room',
  position: { x: 900, y: 450 },
  data: { label: 'Room 3A', roomNumber: '3A' },
}
```

### Adding New Weeks
1. Create components in `src/components/weeks/week6/`
2. Add tab in `App.tsx`
3. Update `TEACHING_PLAN.md` with new concepts

### Styling
- Colors: Modify `src/index.css` CSS variables
- Components: Edit Shadcn components in `src/components/ui/`

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Vite will automatically try ports 5174, 5175, etc.
```

**TypeScript errors?**
```bash
npm run build  # Check for type errors
```

**Styles not loading?**
```bash
# Ensure Tailwind is configured in tailwind.config.js
```

## 📖 Additional Resources

- [TEACHING_PLAN.md](./TEACHING_PLAN.md) - Detailed 5-week curriculum
- [React Flow Docs](https://reactflow.dev/)
- [Shadcn UI Docs](https://ui.shadcn.com/)
- [React Official Docs](https://react.dev/)

## 🤝 Contributing

This is a teaching project! Contributions welcome:
1. Fork the repository
2. Add new concepts or improve existing ones
3. Submit a pull request

## 📝 License

MIT License - Feel free to use for educational purposes!

---

**Built with ❤️ for React learners**

Happy Teaching! ⚡💡
# BulbReact
# BulbReact
