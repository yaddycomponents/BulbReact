import { CodeRunner } from "./CodeRunner";
import type { Lesson } from "./lessons";

/** A "Before React" lesson: every part is its own runnable snippet. */
export function BasicsLesson({ lesson }: { lesson: Lesson }) {
  return (
    <div className="absolute inset-0 overflow-y-auto bg-gray-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-6">
        <nav aria-label="Parts of this lesson" className="flex flex-wrap gap-2">
          {lesson.snippets.map((s) => (
            <a
              key={s.id}
              href={`#part-${s.id}`}
              className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600 transition hover:border-brand-300 hover:text-brand-700"
            >
              {s.id.replace("-", ".")} {s.title}
            </a>
          ))}
        </nav>

        {lesson.snippets.map((s) => (
          <CodeRunner key={s.id} snippet={s} />
        ))}

        {lesson.outro && (
          <p className="rounded-xl border border-brand-200 bg-brand-50 px-5 py-4 text-sm font-medium text-brand-800">
            {lesson.outro}
          </p>
        )}

        <p className="pb-4 text-center text-sm text-gray-500">
          Rule to remember: state is a snapshot. Replace it, never edit it.
        </p>
      </div>
    </div>
  );
}
