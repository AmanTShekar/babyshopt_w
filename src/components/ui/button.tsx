import Link from "next/link";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "soft" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "toy-pill-dark bg-button text-button-text border border-transparent hover:bg-button-hover active:bg-button-active",
  secondary:
    "toy-pill bg-surface text-ink border border-line-strong hover:bg-[oklch(0.922_0.032_265)] active:bg-[oklch(0.895_0.042_265)]",
  outline:
    "bg-surface-elevated text-button border-2 border-button hover:bg-surface active:bg-[oklch(0.922_0.032_265)]",
  soft:
    "toy-pill bg-surface-elevated text-ink border border-line hover:border-line-strong hover:bg-surface active:bg-[oklch(0.925_0.03_265)]",
  ghost:
    "bg-transparent text-ink border border-transparent hover:bg-surface active:bg-[oklch(0.922_0.032_265)]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-ui",
  md: "min-h-12 px-6 text-ui",
  lg: "min-h-14 px-7 text-base",
  icon: "min-h-11 min-w-11 h-11 w-11 p-0",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    "tap-control inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none",
    "disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:active:scale-100",
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className,
  );
}

export interface ButtonProps
  extends ComponentPropsWithRef<"button">,
    Omit<ButtonStyleOptions, "className"> {
  loading?: boolean;
  loadingLabel?: string;
  children?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  loadingLabel,
  disabled,
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {loading ? (
        <>
          <LoaderCircle
            className="h-5 w-5 shrink-0 animate-spin"
            aria-hidden="true"
            strokeWidth={2.2}
          />
          {size !== "icon" && <span>{loadingLabel ?? children}</span>}
        </>
      ) : (
        children
      )}
    </button>
  );
}

export interface ButtonLinkProps
  extends ComponentPropsWithRef<typeof Link>,
    Omit<ButtonStyleOptions, "className"> {
  children: ReactNode;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {children}
    </Link>
  );
}
