import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ColorPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  floorNumber: number | null;
  onColorSelect: (color: string) => void;
}

const colors = [
  { name: 'Yellow', hex: '#facc15', emoji: '💛' },
  { name: 'Red', hex: '#ef4444', emoji: '❤️' },
  { name: 'Blue', hex: '#3b82f6', emoji: '💙' },
  { name: 'Green', hex: '#22c55e', emoji: '💚' },
  { name: 'Purple', hex: '#a78bfa', emoji: '💜' },
  { name: 'Orange', hex: '#f97316', emoji: '🧡' },
  { name: 'Pink', hex: '#ec4899', emoji: '💗' },
  { name: 'White', hex: '#f3f4f6', emoji: '🤍' },
];

export function ColorPickerDialog({ open, onOpenChange, floorNumber, onColorSelect }: ColorPickerDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Change Bulb Color - Floor {floorNumber}</DialogTitle>
          <DialogDescription>
            Using useRef to directly manipulate the bulb DOM element
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Badge variant="outline" className="w-full justify-center bg-purple-50 text-purple-700 border-purple-300">
            🎨 useRef - Direct DOM Access (No Re-render!)
          </Badge>
          <div className="grid grid-cols-2 gap-3">
            {colors.map((color) => (
              <Button
                key={color.hex}
                onClick={() => {
                  onColorSelect(color.hex);
                  onOpenChange(false);
                }}
                style={{
                  backgroundColor: color.hex,
                  color: color.hex === '#f3f4f6' ? '#000' : '#fff',
                }}
                className="h-16 text-base font-semibold"
              >
                {color.emoji} {color.name}
              </Button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
