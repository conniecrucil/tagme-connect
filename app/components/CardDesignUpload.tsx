import { useRef } from "react";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import { useConfiguration } from "~/providers/configuration-provider";

// The upload function accepts requests up to 6 MB, and encoding adds a third to the file size
const MAX_FILE_MB = 4;

/**
 * Optional card design picker. The image is kept in the configuration context,
 * so a design chosen on the product page is still there on the request form.
 */
export function CardDesignUpload({ disabled = false }: { disabled?: boolean }) {
  const { images, updateImage } = useConfiguration();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (file: File) => {
    if (!file.type.match(/image\/(jpeg|jpg|png)/)) {
      toast.error('Please upload a JPG or PNG image.');
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      toast.error(`Please upload an image smaller than ${MAX_FILE_MB} MB.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataURI = e.target?.result as string;
      const ext = dataURI.split(',')[0].split(':')[1].split('/')[1].split(';')[0];
      updateImage('cardDesign', { url: dataURI, blob: dataURI, ext, mime: file.type, resized: null });
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    updateImage('cardDesign', { url: null, blob: null, ext: null, mime: null, resized: null });
  };

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
      {images.cardDesign.url ? (
        <div className="space-y-2">
          <img
            src={images.cardDesign.url}
            alt="Card design preview"
            className="max-h-16 mx-auto rounded"
          />
          <Button type="button" variant="outline" size="sm" onClick={handleRemove} disabled={disabled}>
            Remove
          </Button>
        </div>
      ) : (
        <>
          <Button type="button" variant="outline" onClick={() => inputRef.current?.click()} disabled={disabled}>
            Upload Card Design
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png"
            aria-label="Card design file"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleUpload(file);
              // Lets the same file be picked again after an error
              e.target.value = '';
            }}
          />
        </>
      )}
    </div>
  );
}
