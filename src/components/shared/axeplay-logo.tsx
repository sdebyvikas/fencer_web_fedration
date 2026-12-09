import { cn } from "@/lib/utils";
import colorfulLogo from "@/assets/logos/axeplaylogo.png";
import lightLogo from "@/assets/logos/light_logo.png";

interface AxeplayLogoProps {
  className?: string;
  variant?: "auto" | "color" | "light" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
}

export function AxeplayLogo({
  className,
  variant = "auto", // 'auto' mode me Light me Color Logo aur Dark me White Logo aayega
  size = "md",
}: AxeplayLogoProps) {
  const sizeClasses = {
    sm: "h-6 sm:h-7",
    md: "h-8 sm:h-9",
    lg: "h-10 sm:h-12",
    xl: "h-14 sm:h-16",
  };

  return (
    <div className={cn("flex items-center select-none", className)}>
      {variant === "color" && (
        <img
          src={colorfulLogo}
          alt="AXEPLAY"
          className={cn("w-auto object-contain transition-all", sizeClasses[size])}
        />
      )}

      {variant === "light" && (
        <img
          src={lightLogo}
          alt="AXEPLAY"
          className={cn("w-auto object-contain transition-all", sizeClasses[size])}
        />
      )}

      {variant === "dark" && (
        <img
          src={colorfulLogo}
          alt="AXEPLAY"
          className={cn("w-auto object-contain transition-all brightness-0", sizeClasses[size])}
        />
      )}

      {variant === "auto" && (
        <>
          {/* Light Mode: Colorful Logo */}
          <img
            src={colorfulLogo}
            alt="AXEPLAY"
            className={cn(
              "w-auto object-contain transition-all dark:hidden block",
              sizeClasses[size]
            )}
          />
          {/* Dark Mode: White Logo */}
          <img
            src={lightLogo}
            alt="AXEPLAY"
            className={cn(
              "w-auto object-contain transition-all hidden dark:block",
              sizeClasses[size]
            )}
          />
        </>
      )}
    </div>
  );
}
