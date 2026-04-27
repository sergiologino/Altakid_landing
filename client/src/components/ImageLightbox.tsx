import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type ImageLightboxProps = {
  src: string;
  alt: string;
  /** Обертка кнопки (превью) */
  className?: string;
  /** className для <img> превью */
  imgClassName?: string;
  /** Приоритет загрузки превью */
  fetchPriority?: "high" | "low" | "auto";
  loading?: "eager" | "lazy";
};

/**
 * Кликабельное превью: открывает полноразмерное изображение в модальном окне (пропорции сохраняются, max по высоте экрана).
 */
export function ImageLightbox({
  src,
  alt,
  className,
  imgClassName,
  fetchPriority = "auto",
  loading = "lazy",
}: ImageLightboxProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "group relative block w-full border-0 bg-transparent p-0 text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-[inherit]",
          className
        )}
        aria-label={`Увеличить изображение: ${alt}`}
      >
        <img
          src={src}
          alt={alt}
          className={imgClassName}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
        />
        <span
          className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[10px] font-medium text-white shadow-sm opacity-0 transition group-hover:opacity-100 sm:opacity-90"
          aria-hidden
        >
          <ZoomIn className="h-3 w-3" />
          Во весь экран
        </span>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className={cn(
            "max-h-[96vh] w-auto max-w-[min(98vw,1100px)] translate-x-[-50%] translate-y-[-50%] gap-0 overflow-visible border-0 bg-zinc-950 p-2 shadow-2xl",
            "sm:max-w-[min(98vw,1100px)] sm:rounded-xl",
            "[&>button]:right-2 [&>button]:top-2 [&>button]:text-white [&>button]:ring-offset-zinc-950"
          )}
        >
          <DialogTitle className="sr-only">Полный размер: {alt}</DialogTitle>
          <img
            src={src}
            alt=""
            className="mx-auto max-h-[min(88vh,1200px)] w-auto max-w-full object-contain"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
