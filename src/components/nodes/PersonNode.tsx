import { FaWalking } from 'react-icons/fa';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function PersonNode() {
  return (
    <Card className="min-w-[120px] border border-gray-300 shadow-sm bg-white">
      <CardContent className="p-4 flex flex-col items-center gap-2">
        <FaWalking className="text-gray-600" size={48} />
        <Badge variant="outline" className="bg-gray-50 text-gray-900 border-gray-200">
          Drag Me!
        </Badge>
      </CardContent>
    </Card>
  );
}
