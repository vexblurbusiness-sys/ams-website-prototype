import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  className?: string;
  ratio?: "square" | "wide" | "banner" | "portrait" | "map" | "thumb";
};

const ratios: Record<NonNullable<ImagePlaceholderProps["ratio"]>, string> = {
  square: "aspect-square",
  wide: "aspect-[16/9]",
  banner: "aspect-[21/9]",
  portrait: "aspect-[4/5]",
  map: "aspect-[16/7]",
  thumb: "aspect-[4/3]",
};

export function ImagePlaceholder({ className, ratio = "wide" }: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-sm border-2 border-dashed border-border bg-muted",
        ratios[ratio],
        className,
      )}
      aria-label="image placeholder"
    >
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false" preserveAspectRatio="none">
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" className="text-border" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" className="text-border" strokeWidth="1" />
      </svg>
      <span className="absolute bottom-4 left-4 h-8 w-10 rounded-sm border-2 border-border bg-background" />
      <span className="absolute bottom-8 left-9 h-2 w-2 rounded-full bg-border" />
    </div>
  );
}
