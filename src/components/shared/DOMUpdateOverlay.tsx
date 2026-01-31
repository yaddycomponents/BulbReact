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
        <div className="absolute inset-0 bg-orange-400 opacity-20 animate-pulse" />

        {/* DOM Tree visualization */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border-4 border-orange-500 rounded-lg p-6 shadow-2xl animate-bounce">
          <div className="text-center space-y-2">
            <div className="text-2xl font-bold text-orange-700">
              ⚠️ Full DOM Re-render
            </div>
            <div className="text-sm text-gray-600">
              Entire tree rebuilt from scratch
            </div>
            <div className="mt-4 space-y-1 text-left">
              <div className="flex items-center gap-2 text-orange-600">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-ping" />
                <span className="text-xs">document.querySelector()</span>
              </div>
              <div className="flex items-center gap-2 text-orange-600">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-ping" />
                <span className="text-xs">Update classes</span>
              </div>
              <div className="flex items-center gap-2 text-orange-600">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-ping" />
                <span className="text-xs">Update text content</span>
              </div>
              <div className="flex items-center gap-2 text-orange-600">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-ping" />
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
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-4 border-orange-400 rounded-full"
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
      <div className="absolute inset-0 bg-blue-400 opacity-5" />

      {/* Targeted update indicator */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border-4 border-blue-500 rounded-lg p-6 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="text-2xl font-bold text-blue-700">
            ✨ Smart Update
          </div>
          <div className="text-sm text-gray-600">
            Only this component re-rendered
          </div>
          <div className="mt-4 space-y-1 text-left">
            <div className="flex items-center gap-2 text-blue-600">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-xs">setState() called</span>
            </div>
            <div className="flex items-center gap-2 text-blue-600">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-xs">Virtual DOM diff</span>
            </div>
            <div className="flex items-center gap-2 text-blue-600">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-xs">Patch only changed elements</span>
            </div>
            <div className="flex items-center gap-2 text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-xs font-bold">✓ Efficient update!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
