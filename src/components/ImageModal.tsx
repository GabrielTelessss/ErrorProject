import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ImageModalProps {
  isOpen: boolean;
  imageSrc?: string;
  onClose: () => void;
}

export function ImageModal({ isOpen, imageSrc, onClose }: ImageModalProps) {
  if (!imageSrc) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>Visualizar Imagem</DialogTitle>
        </DialogHeader>
        <div className="p-6 pt-2">
          <div className="flex justify-center items-center">
            <img
              src={imageSrc}
              alt="Print do erro"
              className="max-w-full max-h-[70vh] object-contain rounded-lg border border-border"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}