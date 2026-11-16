import React from "react";
import Link from "next/link";

interface NavItemProps {
  href: string;
  children: React.ReactNode;
  isActive?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const NavItem: React.FC<NavItemProps> = ({
  href,
  children,
  isActive,
  className,
  onClick,
}) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative rounded-full text-sm font-medium px-5 py-3 transition-all duration-400 leading-none h-full flex items-center
        ${isActive
          ? "text-fg-primary bg-surface-selected "
          : "text-fg-tertiary hover:text-fg-primary after:w-0 hover:after:w-full"
        } ${className || ""}`}
    >
      {isActive ? <span className="top-0 left-1/2 absolute bg-fg-primary rounded-b-full w-8 h-[3px] -translate-x-1/2"></span> : ""}
      {children}
    </Link>
  );
};
