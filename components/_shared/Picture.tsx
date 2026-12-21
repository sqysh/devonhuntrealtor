import Image from "next/image";
import { CSSProperties, FC } from "react";

interface PitureProps {
  src: string;
  alt: string;
  className: string;
  priority: boolean;
  imgRef?: any;
  style?: CSSProperties;
  /** Rendered width hint so the browser fetches a file that size, not
      one as wide as the screen. */
  sizes?: string;
  /** Intrinsic size. Pass it for images sized by `h-auto`, so the
      browser reserves their space and the page doesn't jump. */
  width?: number;
  height?: number;
}

const Picture: FC<PitureProps> = ({
  src,
  alt,
  className,
  priority = false,
  imgRef,
  style,
  sizes = "100vw",
  width = 0,
  height = 0,
}) => {
  return (
    <Image
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
      // Next 16 renamed `priority` to `preload`.
      preload={priority}
      style={style}
    />
  );
};

export default Picture;
