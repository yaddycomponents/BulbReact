interface DOMUpdateOverlayProps {
  show: boolean;
  type: "vanilla" | "react";
  targetNodeId?: string;
}

export function DOMUpdateOverlay({ show, type }: DOMUpdateOverlayProps) {
  if (!show) return null;

  if (type === "vanilla") {
    return (
      <div className="absolute inset-0 pointer-events-none z-50">
        {/* Full screen flash effect */}
        <div className="absolute inset-0 bg-gray-200 opacity-20 " />

        {/* DOM Tree visualization */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-brand-500 rounded-lg p-6 shadow-sm ">
          <div className="text-center space-y-2">
            <div className="text-2xl font-semibold text-gray-900">
              Full DOM Re-render
            </div>
            <div className="text-sm text-gray-600">
              Entire tree rebuilt from scratch
            </div>
            <div className="mt-4 space-y-1 text-left">
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-2 h-2 bg-brand-600 rounded-full " />
                <span className="text-xs">document.querySelector()</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-2 h-2 bg-brand-600 rounded-full " />
                <span className="text-xs">Update classes</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-2 h-2 bg-brand-600 rounded-full " />
                <span className="text-xs">Update text content</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-2 h-2 bg-brand-600 rounded-full " />
                <span className="text-xs">Browser repaint</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ripple effect from all nodes */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <div
              key={`ripple-${i}`}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-gray-200 rounded-full"
              style={{
                width: `${(i + 1) * 200}px`,
                height: `${(i + 1) * 200}px`,
                animation: `ping 1.5s cubic-bezier(0, 0, 0.2, 1) ${i * 0.1}s`,
                opacity: 0.3 - i * 0.05,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // React - targeted component update
  return (
    <div className="absolute inset-0 pointer-events-none z-50">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gray-200 opacity-5" />

      {/* Targeted update indicator */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-brand-500 rounded-lg p-6 shadow-sm">
        <div className="text-center space-y-2">
          <div className="text-2xl font-semibold text-gray-900">
            Smart Update
          </div>
          <div className="text-sm text-gray-600">
            Only this component re-rendered
          </div>
          <div className="mt-4 space-y-1 text-left">
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-2 h-2 bg-brand-600 rounded-full " />
              <span className="text-xs">setState() called</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-2 h-2 bg-brand-600 rounded-full " />
              <span className="text-xs">Virtual DOM diff</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-2 h-2 bg-brand-600 rounded-full " />
              <span className="text-xs">Patch only changed elements</span>
            </div>
            <div className="flex items-center gap-2 text-green-700">
              <div className="w-2 h-2 bg-green-600 rounded-full" />
              <span className="text-xs font-semibold">Efficient update!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
