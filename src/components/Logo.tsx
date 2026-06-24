import Image from "next/image";

type LogoProps = {
  className?: string;
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { h: 32, w: 32 },
  md: { h: 44, w: 44 },
  lg: { h: 64, w: 64 },
};

export default function Logo({ className = "", variant = "dark", size = "md" }: LogoProps) {
  const { h, w } = sizes[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Image
        src="/Gralera Auto Logo.png"
        alt="Gralera Auto"
        width={w}
        height={h}
        className="object-contain"
        priority
      />
      <span
        className={`text-lg font-bold tracking-tight ${
          variant === "light" ? "text-white" : "text-brand-navy"
        }`}
      >
        Gralera{" "}
        <span className={variant === "light" ? "text-brand-light" : "text-brand"}>
          Auto
        </span>
      </span>
    </div>
  );
}
