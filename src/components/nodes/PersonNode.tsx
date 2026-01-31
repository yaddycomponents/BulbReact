import { FaWalking } from 'react-icons/fa';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function PersonNode() {
  return (
    <Card className="min-w-[120px] border-2 border-blue-500 shadow-lg bg-blue-50">
      <CardContent className="p-4 flex flex-col items-center gap-2">
        <FaWalking className="text-blue-600" size={48} />
        <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-400">
          🚶 Drag Me!
        </Badge>
      </CardContent>
    </Card>
  );
}
