"use client";
import Link from "next/link";
import { useMainContext } from "../../../app/providers";
import ThemeSwitcher from "./ThemeSwitcher/ThemeSwitcher";
import { useState } from "react";
import { usePathname } from "next/navigation";

const buttons: { name: string; ref: string }[] = [
  { name: "Feed", ref: "/feed" },
  { name: "Digest", ref: "/digest" },
  { name: "Discover", ref: "/discover" },
];

export default function Header() {
  const { setLoginStatus, loginStatus } = useMainContext();
  const page = usePathname();

  return (
    <header className="shrink-0 h-14 border-b border-border flex items-center justify-between px-9 gap-10">
      <div className="flex gap-13 items-center">
        <Link className="text-lg font-bold flex items-center gap-2" href={"/"}>
          <div className="w-5.5 h-5.5 bg-accent rounded-sm"></div>
          Frontpage
        </Link>
        {loginStatus === "logged" && (
          <div className="flex gap-4 text-base font-normal">
            {buttons.map((button, i) => (
              <Link
                key={i}
                href={button.ref}
                className={`header-button ${page === button.ref ? "bg-bg-tertiary text-text-primary" : ""}`}
              >
                {button.name}
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="flex gap-4 items-center">
        <button className="h-8 w-8 flex items-center justify-center rounded-sm border border-border">
          +
        </button>
        <ThemeSwitcher />
        {loginStatus !== "logged" ? (
          <button
            onClick={() => {
              setLoginStatus((prev) =>
                prev === "logging" ? "unregistered" : "logging",
              );
            }}
          >
            Login
          </button>
        ) : (
          <Link href={"/profile"}>Profile</Link>
        )}
      </div>
    </header>
  );
}
