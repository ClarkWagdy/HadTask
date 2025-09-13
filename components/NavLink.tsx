"use client";
import Image from "next/image";
import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type NavLinkProps = LinkProps & {
  children?: ReactNode;
  exact?: boolean;
  icon: string;
  text:string;
  activeClassName?: string;
  inactiveClassName?: string;
};

export default function NavLink({
  href,
  children,
  icon,
  text,
  exact,
  activeClassName = "bg-slate-300 font-semibold",
  inactiveClassName = "text-gray-600 hover:text-gray-900",
  ...props
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = exact
    ? pathname === href
    : pathname.startsWith(href.toString());

  return (
    <Link
      href={href}
      {...props}
      className={`${
        isActive ? activeClassName : inactiveClassName
      } btn text-gray-500 hover:bg-slate-200 rounded-xl p-2 justify-center flex flex-col items-center`}
    >
      <Image src={icon} width={50} height={50} alt={text} />
      {text}
    </Link>
  );
}
