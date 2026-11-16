"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  className = "",
  disabled,
  ...props
}) => {
  const variantClasses = {
    primary:
      "bg-action-primary text-action-primary-fg hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(59,130,246,0.35)] active:translate-y-0",
    secondary:
      "bg-action-secondary text-action-secondary-fg backdrop-blur-md border border-line-default hover:bg-action-secondary-hover active:bg-action-secondary-pressed hover:border-line-focus hover:-translate-y-0.5",
    ghost: "bg-action-ghost text-action-ghost-fg hover:bg-action-ghost-hover active:bg-action-ghost-pressed",
    outline:
      "bg-transparent text-fg-primary border border-line-focus hover:border-[#3b82f6] hover:bg-[#3b82f6]/5",
  }[variant];

  const sizeClasses = {
    sm: "px-3 py-1 text-sm",
    md: "px-3 py-2 text-md",
    lg: "px-6 py-3 text-md",
  }[size];

  const baseClasses =
    "inline-flex items-center justify-center rounded-xl font-medium cursor-pointer transition-all duration-300 gap-2 outline-none relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed";

  const classes = `
    ${baseClasses}
    ${variantClasses}
    ${sizeClasses}
    ${fullWidth ? "w-full" : ""}
    ${isLoading ? "text-transparent!" : ""}
    ${className}
  `.trim();

  return (
    <button className={classes} disabled={disabled || isLoading} {...props}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-line-focus border-t-line-selected rounded-full animate-spin" />
        </div>
      )}
      {!isLoading && leftIcon && <span>{leftIcon}</span>}
      <span>{children}</span>
      {!isLoading && rightIcon && <span>{rightIcon}</span>}
    </button>
  );
};
