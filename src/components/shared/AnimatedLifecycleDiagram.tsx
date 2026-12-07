import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';

interface AnimatedLifecycleDiagramProps {
  roomType: 'bad' | 'good' | 'none';
  isActive: boolean;
}

const BAD_STEPS = [
  { id: 1, label: 'Component Renders', color: 'bg-gray-50 border-gray-200', isError: false },
  { id: 2, label: 'setTimeout() runs ← IN RENDER!', color: 'bg-red-50 border-red-500', isError: true },
  { id: 3, label: 'Timer fires → setState()', color: 'bg-gray-50 border-brand-500', isError: false },
  { id: 4, label: 'Re-render triggered!', color: 'bg-red-50 border-red-500', isError: true },
  { id: 5, label: 'NEW setTimeout() ← LOOP!', color: 'bg-red-100 border-red-500', isError: true },
];

const GOOD_STEPS = [
  { id: 1, label: 'Component Renders', color: 'bg-gray-50 border-gray-200', isError: false },
  { id: 2, label: 'Render completes ← Clean!', color: 'bg-green-50 border-green-500', isError: false },
  { id: 3, label: 'DOM updates committed', color: 'bg-gray-50 border-brand-500', isError: false },
  { id: 4, label: 'useEffect runs ← AFTER!', color: 'bg-green-50 border-green-500', isError: false },
  { id: 5, label: 'setTimeout() created (once)', color: 'bg-gray-50 border-brand-500', isError: false },
  { id: 6, label: 'Timer fires → setState()', color: 'bg-green-50 border-green-500', isError: false },
  { id: 7, label: 'Cleanup runs', color: 'bg-gray-50 border-brand-500', isError: false },
  { id: 8, label: 'Controlled!', color: 'bg-green-50 border-green-500', isError: false },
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
      <Card className="p-4 bg-gray-50 border border-gray-300">
        <div className="text-center text-gray-500 text-sm py-4">
          <div>Drag timer trigger near a room to see lifecycle</div>
        </div>
      </Card>
    );
  }

  const steps = roomType === 'bad' ? BAD_STEPS : GOOD_STEPS;
  const title = roomType === 'bad' ? 'Broken Lifecycle' : 'Proper Lifecycle';
  const bgColor = roomType === 'bad' ? 'bg-red-50' : 'bg-green-50';
  const borderColor = roomType === 'bad' ? 'border-red-200' : 'border-green-200';

  return (
    <Card className={`p-4 ${bgColor} border ${borderColor}`}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-sm">{title}</h3>
        {roomType === 'bad' && loopCount > 0 && (
          <div className="text-xs bg-red-600 text-white px-2 py-1 rounded ">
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
                  ? `${step.color} scale-105 shadow-sm ${step.isError ? '' : ''}`
                  : isPast
                  ? `${step.color} opacity-70`
                  : 'bg-gray-100 border-gray-300 opacity-40'
                }
              `}
            >
              <span className={`font-semibold ${isActive ? 'text-lg' : ''}`}>
                {isActive ? '→' : step.id}
              </span>
              <span className={isActive ? 'font-semibold' : ''}>{step.label}</span>
            </div>
          );
        })}

        {roomType === 'bad' && currentStep >= 2 && (
          <div className="mt-2 bg-gray-900 text-gray-100 p-2 rounded text-xs text-center font-semibold ">
            INFINITE LOOP IN PROGRESS!
          </div>
        )}

        {roomType === 'good' && currentStep === GOOD_STEPS.length - 1 && (
          <div className="mt-2 bg-gray-900 text-gray-100 p-2 rounded text-xs text-center font-semibold">
            Complete! No infinite loop!
          </div>
        )}
      </div>
    </Card>
  );
}
