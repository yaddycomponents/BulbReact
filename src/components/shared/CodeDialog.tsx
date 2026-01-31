import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CodeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  code: string;
}

export function CodeDialog({
  open,
  onOpenChange,
  title,
  description,
  code,
}: CodeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto">
            <code className="text-sm">{code}</code>
          </pre>
        </div>
      </DialogContent>
    </Dialog>
  );
}
