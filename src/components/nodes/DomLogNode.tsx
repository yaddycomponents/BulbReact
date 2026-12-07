import { Card, CardContent } from '@/components/ui/card';
import { DomWriteLog, type DomLogEntry } from '../shared/DomWriteLog';

interface DomLogNodeProps {
  data: {
    title: string;
    subtitle: string;
    entries: DomLogEntry[];
  };
}

/** Sits beside the bulbs and lists every DOM update as it happens. */
export function DomLogNode({ data }: DomLogNodeProps) {
  return (
    <Card className="w-[340px] border-gray-200 bg-white shadow-sm">
      <CardContent className="space-y-3 p-4">
        <div>
          <div className="text-sm font-semibold text-gray-900">{data.title}</div>
          <div className="text-xs text-gray-500">{data.subtitle}</div>
        </div>
        <DomWriteLog entries={data.entries} emptyText="Flip the switch to see the DOM updates" />
      </CardContent>
    </Card>
  );
}
