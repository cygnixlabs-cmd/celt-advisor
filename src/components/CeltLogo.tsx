import { LOGO_PNG, LOGO_WEBP } from "@/lib/assets";

type Props = {
  className?: string;
  size?: number;
  alt?: string;
  priority?: boolean;
};

export function CeltLogo({
  className = "",
  size = 64,
  alt = "CELT Educational Consultancy Centre — Education you can believe in",
  priority = false,
}: Props) {
  return (
    <picture>
      <source srcSet={LOGO_WEBP} type="image/webp" />
      <img
        src={LOGO_PNG}
        alt={alt}
        width={size}
        height={size}
        decoding={priority ? "sync" : "async"}
        loading={priority ? "eager" : "lazy"}
        className={`h-auto w-auto object-contain ${className}`}
      />
    </picture>
  );
}
