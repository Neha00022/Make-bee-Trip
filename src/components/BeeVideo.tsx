interface BeeVideoProps {
  className?: string;
  size?: number;
}

/**
 * BeeVideo — realistic looping bee video clip with transparent-feeling
 * blend for use as a scroll companion or hero element.
 */
export const BeeVideo = ({ className = "", size = 96 }: BeeVideoProps) => (
  <video
    src="/bee.mp4"
    autoPlay
    loop
    muted
    playsInline
    width={size}
    height={size}
    aria-hidden="true"
    className={`object-cover rounded-full mix-blend-multiply ${className}`}
    style={{ width: size, height: size }}
  />
);
