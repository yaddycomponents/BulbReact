import { useState, type ReactNode } from 'react';
import { PanelRightClose, PanelRightOpen } from 'lucide-react';

interface FlowShellProps {
  /** The React Flow canvas. */
  children: ReactNode;
  /** Explanation shown in a panel docked to the right, so it never covers the diagram. */
  panel?: ReactNode;
}

/**
 * Lays out a page as canvas + docked notes panel. The panel can be hidden,
 * which is handy when projecting the diagram in class.
 */
export function FlowShell({ children, panel }: FlowShellProps) {
  // Start closed on small screens so the diagram gets the room.
  const [open, setOpen] = useState(() => window.innerWidth >= 1280);

  return (
    <div className="flex h-full w-full min-h-0">
      <div className="relative min-w-0 flex-1">
        {children}
        {panel && !open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-xs hover:bg-gray-50"
          >
            <PanelRightOpen className="size-4" />
            Show notes
          </button>
        )}
      </div>

      {panel && open && (
        <aside className="flex w-[340px] shrink-0 flex-col border-l border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">Notes</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700"
              aria-label="Hide notes"
            >
              <PanelRightClose className="size-4" />
              Hide
            </button>
          </div>
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 text-sm text-gray-700">
            {panel}
          </div>
        </aside>
      )}
    </div>
  );
}
