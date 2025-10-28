"use client";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";

const NavButton = ({ children, href, onClick }) => {
  const pathName = usePathname();
  const isActive = pathName === href;
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`font-semibold px-5 rounded-md py-1 ${
        isActive && "glassy-nav"
      }`}
    >
      {children}
    </Link>
  );
};

export default NavButton;
