import React from "react";
import logoHelloIpanema from "../../assets/images/hello-ipanema-logo.svg";
import LazyImage from "../LazyImage/LazyImage";

interface LogoProps {
  className?: string;
  height?: number | string;
  width?: number | string;
}

const Logo: React.FC<LogoProps> = ({
  className = "",
  height = 30,
  width = 80,
}) => {
  return (
    <div className={`logo ${className}`}>
      <LazyImage
        src={logoHelloIpanema}
        alt="Hello Ipanema Logo"
        aria-label="Hello Ipanema Logo"
        aria-hidden={false}
        decoding="async"
        title="Hello Ipanema Logo"
        className="w-auto"
        style={{
          height: typeof height === "number" ? `${height}px` : height,
          width: typeof width === "number" ? `${width}px` : width,
        }}
      />
    </div>
  );
};

export default Logo;
