import { cn } from "~/lib/utils";

interface CoastArtProps {
  className?: string;
}

/** Hills and evergreens. Follow it with a `relative bg-spruce` section so the two join without a seam. */
export function CoastTrees({ className }: CoastArtProps) {
  return (
    <img
      src="/coast.svg"
      alt=""
      className={cn(
        "pointer-events-none relative -mb-1.5 block h-[clamp(130px,20vw,300px)] w-full object-cover object-bottom",
        className
      )}
    />
  );
}

/** Rolling tide that runs into the footer. */
export function CoastTide({ className }: CoastArtProps) {
  return (
    <img
      src="/tide.svg"
      alt=""
      className={cn(
        "pointer-events-none -mb-px block h-[clamp(70px,9vw,130px)] w-full object-cover object-bottom",
        className
      )}
    />
  );
}
