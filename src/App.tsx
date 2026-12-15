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
import { BasicsLesson } from "@/components/basics/BasicsLesson";
import { lessons, type Lesson } from "@/components/basics/lessons";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Plus, Zap } from "lucide-react";
import { Navigate, NavLink, Route, Routes, useLocation } from "react-router-dom";

// "Before React": JavaScript and TypeScript basics, one runnable editor per part.
const basicsPages = lessons.map((lesson) => ({
  id: `basics-${lesson.id}`,
  path: `/basics/${lesson.id}`,
  name: lesson.title,
  hook: "Before React",
  weekNum: 0,
  lesson,
}));

type Page = {
  id: string;
  path: string;
  name: string;
  hook: string;
  weekNum: number;
  lesson?: Lesson;
};

const weeks: Page[] = [
  ...basicsPages,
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
    name: "JS vs React",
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
    name: "Side Effects",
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
    name: "Performance",
    hook: "useMemo + useCallback",
    weekNum: 11,
  },
  {
    id: "week10",
    path: "/week10",
    name: "Layout Effect",
    hook: "useLayoutEffect",
    weekNum: 10,
  },
];


const sections = [
  { title: "Before React", ids: basicsPages.map((p) => p.id) },
  { title: "From JavaScript to React", ids: ["week6", "comparison", "week7"] },
  { title: "Data and state", ids: ["week2", "week1"] },
  { title: "Effects", ids: ["week9", "week3", "sideeffects"] },
  { title: "Going further", ids: ["week4", "week5", "week8"] },
  { title: "Performance", ids: ["week11", "week10"] },
];

// Pages where the prop-drilling "Add Features" exercise belongs.
const addFeaturePages = ["/week2", "/week5"];

function WeekPage({ index }: { index: number }) {
  const week = weeks[index];
  const weekNum = week.weekNum;
  const prev = weeks[index - 1];
  const next = weeks[index + 1];

  const getFlowComponent = () => {
    if (week.lesson) return <BasicsLesson lesson={week.lesson} />;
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
    if (week.lesson) return week.lesson.summary;
    switch (weekNum) {
      case 1:
        return "Each room manages its own light state independently";
      case 2:
        return "Every level has a breaker. It passes down: the power it receives && its own breaker";
      case 3:
        return "Motion sensors automatically trigger lights using side effects";
      case 3.5:
        return "Learn what side effects are and why useEffect is critical - see what breaks without it!";
      case 4:
        return "Refs: reach a real DOM node, or remember a value without re-rendering";
      case 5:
        return "Same building as Power Flow, but every card is wired straight to the global power";
      case 6:
        return "Manual DOM updates: your code must remember every element that shows the data";
      case 6.5:
        return "Same bulb, same DOM work. The difference is who decides what to update: you or React";
      case 7:
        return "Change the state and React updates every bulb for you: UI = f(state)";
      case 8:
        return "Complex state logic with voice commands and clap detection using useReducer";
      case 9:
        return "What React does after a click: trigger, render, commit, then effects and paint";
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
      <header className="flex items-center justify-between gap-6 border-b border-gray-200 bg-white px-6 py-4">
        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-2 text-xs font-medium text-gray-500">
            <span className="whitespace-nowrap rounded-full bg-brand-50 px-2 py-0.5 font-semibold text-brand-700 ring-1 ring-brand-200 ring-inset">
              Step {index + 1} of {weeks.length}
            </span>
            <span>{week.hook}</span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-gray-900">{week.name}</h2>
          <p className="mt-0.5 line-clamp-2 text-sm text-gray-600">{getDescription()}</p>
        </div>
        <nav className="flex shrink-0 items-center gap-2">
          {prev && (
            <NavLink
              to={prev.path}
              aria-label={`Previous: ${prev.name}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-xs transition hover:bg-gray-50"
            >
              <ChevronLeft className="size-4" />
              <span className="hidden xl:inline">{prev.name}</span>
            </NavLink>
          )}
          {next && (
            <NavLink
              to={next.path}
              aria-label={`Next: ${next.name}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
            >
              <span className="hidden lg:inline">{next.name}</span>
              <ChevronRight className="size-4" />
            </NavLink>
          )}
        </nav>
      </header>

      <div className="relative min-h-0 flex-1">{getFlowComponent()}</div>
    </>
  );
}

function App() {
  const { pathname } = useLocation();

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900">
      {/* Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col border-r border-gray-200 bg-white">
        <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-brand-600 text-white shadow-xs">
            <Zap className="size-5" fill="currentColor" />
          </div>
          <div>
            <h1 className="text-base font-semibold leading-tight text-gray-900">React Electrical</h1>
            <p className="text-xs text-gray-500">Learn React concepts visually</p>
          </div>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-1.5 px-3 text-xs font-semibold text-gray-500">{section.title}</h3>
              <div className="space-y-0.5">
                {section.ids.map((id) => {
                  const index = weeks.findIndex((w) => w.id === id);
                  const week = weeks[index];
                  return (
                    <NavLink
                      key={week.id}
                      to={week.path}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-lg px-3 py-2 transition ${
                          isActive ? "bg-brand-50" : "hover:bg-gray-50"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                              isActive
                                ? "bg-brand-600 text-white"
                                : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
                            }`}
                          >
                            {index + 1}
                          </span>
                          <span className="min-w-0">
                            <span
                              className={`block truncate text-sm font-semibold ${
                                isActive ? "text-brand-700" : "text-gray-700"
                              }`}
                            >
                              {week.name}
                            </span>
                            <span className={`block truncate text-xs ${isActive ? "text-brand-600" : "text-gray-500"}`}>
                              {week.hook}
                            </span>
                          </span>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}

          {addFeaturePages.includes(pathname) && (
            <div className="border-t border-gray-200 px-3 pt-4">
              <h3 className="mb-2 text-xs font-semibold text-gray-500">Add Features</h3>
              <div className="space-y-2">
                {["Color Alarm", "Temperature", "Security Mode"].map((feature) => (
                  <Button key={feature} variant="outline" size="sm" className="w-full justify-start">
                    <Plus className="mr-1 size-4" />
                    {feature}
                  </Button>
                ))}
              </div>
              <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-900">
                Each feature must be passed through ALL layers!
              </div>
            </div>
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex min-w-0 flex-1 flex-col">
        <Routes>
          <Route path="/" element={<Navigate to={weeks[0].path} replace />} />
          {weeks.map((week, index) => (
            <Route key={week.id} path={week.path} element={<WeekPage index={index} />} />
          ))}
        </Routes>
      </main>
    </div>
  );
}

export default App;
