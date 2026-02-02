import React from "react";

interface NextImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  quality?: number;
  placeholder?: string;
  blurDataURL?: string;
  [key: string]: unknown;
}

const NextImage: React.FC<NextImageProps> = ({
  src,
  alt,
  width,
  height,
  className,
  style,
}) => {
  /* eslint-disable @next/next/no-img-element */
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
    />
  );
  /* eslint-enable @next/next/no-img-element */
};

export default NextImage;
