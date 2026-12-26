"use client";
import Link from "next/link";
import { Pages, useMainContext } from "../../../app/providers";
import ThemeSwitcher from "./ThemeSwitcher/ThemeSwitcher";

const buttons: { name: string; page: Pages; ref: string }[] = [
  { name: "Feed", page: "feedPage", ref: "/feed" },
  { name: "Digest", page: "digestPage", ref: "/digest" },
  { name: "Discover", page: "discoverPage", ref: "/discover" },
];

export default function Header() {
  const { setLoginStatus, loginStatus, setShowingPage } = useMainContext();

  return (
    <header className="shrink-0 h-14 border-b border-border flex items-center justify-between px-9 gap-10">
      <div className="flex gap-7">
        <div>
          <Link className="text-lg font-bold" href={"/"}>
            Frontpage
          </Link>
        </div>
        {/* {loginStatus === "logged" && ( */}
        <div className="flex gap-4 font-semibold">
          {buttons.map((button, i) => (
            <Link
              key={i}
              onClick={() => setShowingPage(button.page)}
              href={button.ref}
            >
              {button.name}
            </Link>
          ))}
        </div>
        {/* )} */}
      </div>
      <div className="flex gap-4">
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
