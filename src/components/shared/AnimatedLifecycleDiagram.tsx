import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';

interface AnimatedLifecycleDiagramProps {
  roomType: 'bad' | 'good' | 'none';
  isActive: boolean;
}

const BAD_STEPS = [
  { id: 1, label: 'Component Renders', color: 'bg-blue-100 border-blue-400', isError: false },
  { id: 2, label: 'setTimeout() runs ← IN RENDER!', color: 'bg-red-200 border-red-600', isError: true },
  { id: 3, label: 'Timer fires → setState()', color: 'bg-orange-100 border-orange-500', isError: false },
  { id: 4, label: 'Re-render triggered!', color: 'bg-red-200 border-red-600', isError: true },
  { id: 5, label: 'NEW setTimeout() ← LOOP!', color: 'bg-red-300 border-red-700', isError: true },
];

const GOOD_STEPS = [
  { id: 1, label: 'Component Renders', color: 'bg-blue-100 border-blue-400', isError: false },
  { id: 2, label: 'Render completes ← Clean!', color: 'bg-green-100 border-green-600', isError: false },
  { id: 3, label: 'DOM updates committed', color: 'bg-purple-100 border-purple-500', isError: false },
  { id: 4, label: 'useEffect runs ← AFTER!', color: 'bg-green-200 border-green-600', isError: false },
  { id: 5, label: 'setTimeout() created (once)', color: 'bg-teal-100 border-teal-500', isError: false },
  { id: 6, label: 'Timer fires → setState()', color: 'bg-green-100 border-green-500', isError: false },
  { id: 7, label: 'Cleanup runs', color: 'bg-amber-100 border-amber-500', isError: false },
  { id: 8, label: '✓ Controlled!', color: 'bg-green-200 border-green-700', isError: false },
];

export function AnimatedLifecycleDiagram({ roomType, isActive }: AnimatedLifecycleDiagramProps) {
  const [currentStep, setCurrentStep] = useState(-1);
  const [loopCount, setLoopCount] = useState(0);

  useEffect(() => {
    if (!isActive || roomType === 'none') {
      setCurrentStep(-1);
      setLoopCount(0);
      return;
    }

    if (roomType === 'bad') {
      // BAD: Infinite loop animation
      let step = 0;
      let loops = 0;

      const interval = setInterval(() => {
        setCurrentStep(step);
        step++;

        if (step >= BAD_STEPS.length) {
          step = 1; // Restart from step 2 (the setTimeout part)
          loops++;
          setLoopCount(loops);
        }
      }, 300); // Fast loop to show the problem

      return () => clearInterval(interval);
    } else {
      // GOOD: Single smooth progression
      let step = 0;

      const interval = setInterval(() => {
        if (step < GOOD_STEPS.length) {
          setCurrentStep(step);
          step++;
        }
      }, 600); // Slower, controlled

      return () => clearInterval(interval);
    }
  }, [isActive, roomType]);

  if (roomType === 'none' || !isActive) {
    return (
      <Card className="p-4 bg-gray-50 border-2 border-gray-300">
        <div className="text-center text-gray-500 text-sm py-4">
          <div className="text-2xl mb-2">👆</div>
          <div>Drag timer trigger near a room to see lifecycle</div>
        </div>
      </Card>
    );
  }

  const steps = roomType === 'bad' ? BAD_STEPS : GOOD_STEPS;
  const title = roomType === 'bad' ? '❌ Broken Lifecycle' : '✅ Proper Lifecycle';
  const bgColor = roomType === 'bad' ? 'bg-red-50' : 'bg-green-50';
  const borderColor = roomType === 'bad' ? 'border-red-400' : 'border-green-400';

  return (
    <Card className={`p-4 ${bgColor} border-2 ${borderColor}`}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-bold text-sm">{title}</h3>
        {roomType === 'bad' && loopCount > 0 && (
          <div className="text-xs bg-red-600 text-white px-2 py-1 rounded animate-pulse">
            Loop #{loopCount}
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isPast = index < currentStep;

          return (
            <div
              key={step.id}
              className={`
                flex items-center gap-2 p-2 rounded border-l-4 text-xs transition-all duration-300
                ${isActive
                  ? `${step.color} scale-105 shadow-lg ${step.isError ? 'animate-pulse' : ''}`
                  : isPast
                  ? `${step.color} opacity-70`
                  : 'bg-gray-100 border-gray-300 opacity-40'
                }
              `}
            >
              <span className={`font-bold ${isActive ? 'text-lg' : ''}`}>
                {isActive ? '→' : step.id}
              </span>
              <span className={isActive ? 'font-semibold' : ''}>{step.label}</span>
            </div>
          );
        })}

        {roomType === 'bad' && currentStep >= 2 && (
          <div className="mt-2 bg-gray-900 text-red-400 p-2 rounded text-xs text-center font-bold animate-pulse">
            💥 INFINITE LOOP IN PROGRESS!
          </div>
        )}

        {roomType === 'good' && currentStep === GOOD_STEPS.length - 1 && (
          <div className="mt-2 bg-gray-900 text-green-400 p-2 rounded text-xs text-center font-bold">
            🎉 Complete! No infinite loop!
          </div>
        )}
      </div>
    </Card>
  );
}
