import { Week1Flow } from "@/components/flows/Week1Flow";
import { Week2Flow } from "@/components/flows/Week2Flow";
import { Week3Flow } from "@/components/flows/Week3Flow";
import { Week4Flow } from "@/components/flows/Week4Flow";
import { Week5Flow } from "@/components/flows/Week5Flow";
import { Week6Flow } from "@/components/flows/Week6Flow";
import { Week7Flow } from "@/components/flows/Week7Flow";
import { Week8Flow } from "@/components/flows/Week8Flow";
import { Week9Flow } from "@/components/flows/Week9Flow";
import { Week10Flow } from "@/components/flows/Week10Flow";
import { Week11Flow } from "@/components/flows/Week11Flow";
import { ComparisonFlow } from "@/components/flows/ComparisonFlow";
import { SideEffectDemoWithFlow } from "@/components/flows/SideEffectDemoWithFlow";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FaBolt, FaPlus } from "react-icons/fa";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";

const weeks = [
  {
    id: "week6",
    path: "/week6",
    name: "Vanilla JS",
    hook: "HTML/CSS/JS",
    weekNum: 6,
  },
  {
    id: "comparison",
    path: "/comparison",
    name: "⚡ JS vs React",
    hook: "Comparison",
    weekNum: 6.5,
  },
  {
    id: "week7",
    path: "/week7",
    name: "React Virtual DOM",
    hook: "React State",
    weekNum: 7,
  },
  {
    id: "week2",
    path: "/week2",
    name: "Power Flow",
    hook: "Props",
    weekNum: 2,
  },
  {
    id: "week1",
    path: "/week1",
    name: "Room Controls",
    hook: "useState",
    weekNum: 1,
  },
  {
    id: "week9",
    path: "/week9",
    name: "Lifecycle & Effects",
    hook: "Lifecycle",
    weekNum: 9,
  },
  {
    id: "week3",
    path: "/week3",
    name: "Motion Sensors",
    hook: "useEffect",
    weekNum: 3,
  },
  {
    id: "sideeffects",
    path: "/sideeffects",
    name: "⚠️ Side Effects",
    hook: "useEffect Deep Dive",
    weekNum: 3.5,
  },
  {
    id: "week4",
    path: "/week4",
    name: "Direct Control",
    hook: "useRef",
    weekNum: 4,
  },
  {
    id: "week5",
    path: "/week5",
    name: "Global Power",
    hook: "Context",
    weekNum: 5,
  },
  {
    id: "week8",
    path: "/week8",
    name: "Voice Control",
    hook: "useReducer",
    weekNum: 8,
  },
  {
    id: "week11",
    path: "/week11",
    name: "⚡ Performance",
    hook: "useMemo + useCallback",
    weekNum: 11,
  },
  {
    id: "week10",
    path: "/week10",
    name: "⏱️ Layout Effect",
    hook: "useLayoutEffect",
    weekNum: 10,
  },
];

function WeekPage({
  weekNum,
  weekName,
}: {
  weekNum: number;
  weekName: string;
}) {
  const getFlowComponent = () => {
    switch (weekNum) {
      case 1:
        return <Week1Flow />;
      case 2:
        return <Week2Flow />;
      case 3:
        return <Week3Flow />;
      case 3.5:
        return <SideEffectDemoWithFlow />;
      case 4:
        return <Week4Flow />;
      case 5:
        return <Week5Flow />;
      case 6:
        return <Week6Flow />;
      case 6.5:
        return <ComparisonFlow />;
      case 7:
        return <Week7Flow />;
      case 8:
        return <Week8Flow />;
      case 9:
        return <Week9Flow />;
      case 10:
        return <Week10Flow />;
      case 11:
        return <Week11Flow />;
      default:
        return <Week1Flow />;
    }
  };

  const getDescription = () => {
    switch (weekNum) {
      case 1:
        return "Each room manages its own light state independently";
      case 2:
        return "Main power flows through floors → hallways → apartments → rooms";
      case 3:
        return "Motion sensors automatically trigger lights using side effects";
      case 3.5:
        return "Learn what side effects are and why useEffect is critical - see what breaks without it!";
      case 4:
        return "Direct DOM access for precise control without re-renders";
      case 5:
        return "Global state accessible from any component without prop drilling";
      case 6:
        return "Manual DOM manipulation - the old way of updating UI elements";
      case 6.5:
        return "Side-by-side comparison of Vanilla JS vs React: same DOM work, but who decides what to update?";
      case 7:
        return "React automatically re-renders when state changes - no manual updates needed";
      case 8:
        return "Complex state logic with voice commands and clap detection using useReducer";
      case 9:
        return "Understanding React component lifecycle and the importance of useEffect for side effects";
      case 10:
        return "useLayoutEffect vs useEffect - prevent visual flicker by measuring before browser paint";
      case 11:
        return "useMemo caches expensive calculations, useCallback memoizes functions - skip unnecessary work";
      default:
        return "Component state management";
    }
  };

  return (
    <>
      {/* Top Bar - Hide for comparison views */}
      {weekNum !== 6.5 && weekNum !== 3.5 && (
        <div className="bg-white border-b border-gray-200 p-4">
          <div>
            <h2 className="text-2xl font-bold">{weekName}</h2>
            <p className="text-sm text-gray-500">{getDescription()}</p>
          </div>
        </div>
      )}

      {/* React Flow Canvas */}
      <div className="flex-1 relative">{getFlowComponent()}</div>
    </>
  );
}

function App() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <FaBolt className="text-yellow-500 text-2xl" />
            <h1 className="text-xl font-bold">React Electrical</h1>
          </div>
          <p className="text-xs text-gray-500">Learn React concepts visually</p>
        </div>

        {/* Week Navigation */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-xs font-semibold text-gray-400 uppercase mb-3">
            Concepts
          </h3>
          <div className="space-y-2">
            {weeks.map((week) => (
              <NavLink
                key={week.id}
                to={week.path}
                className={({ isActive }) =>
                  `block w-full text-left px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="font-medium text-sm">{week.name}</div>
                    <div
                      className={`text-xs ${isActive ? "text-blue-100" : "text-gray-500"}`}
                    >
                      {week.hook}
                    </div>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Add Node Section */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-xs font-semibold text-gray-400 uppercase mb-3">
              Add Features
            </h3>
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
              >
                <FaPlus className="mr-2" />
                Color Alarm
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
              >
                <FaPlus className="mr-2" />
                Temperature
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
              >
                <FaPlus className="mr-2" />
                Security Mode
              </Button>
            </div>
            <Card className="mt-4 p-3 bg-red-50 border-red-200">
              <p className="text-xs text-red-800">
                ⚠️ Each feature must be passed through ALL layers!
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<Navigate to="/week6" replace />} />
          {weeks.map((week) => (
            <Route
              key={week.id}
              path={week.path}
              element={<WeekPage weekNum={week.weekNum} weekName={week.name} />}
            />
          ))}
        </Routes>
      </div>
    </div>
  );
}

export default App;
