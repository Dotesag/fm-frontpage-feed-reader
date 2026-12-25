"use client"
import { Pages, useMainContext } from "../../../app/providers";
import ThemeSwitcher from "./ThemeSwitcher/ThemeSwitcher";

const buttons: { name: string; page: Pages }[] = [
  { name: "Feed", page: "feedPage" },
  { name: "Digest", page: "digestPage" },
  { name: "Discover", page: "discoverPage" },
];

export default function Header() {
  const { setLoginStatus, loginStatus, setShowingPage } = useMainContext();

  return (
    <header className="shrink-0 h-14 border-b border-border flex items-center justify-between px-9 gap-10">
      <div className="flex gap-7">
        <div>
          <h1 className="text-lg font-bold">Frontpage</h1>
        </div>
        {loginStatus === "logged" && (
          <div className="flex gap-4 font-semibold">
            {buttons.map((button, i) => (
              <button key={i} onClick={() => setShowingPage(button.page)}>
                {button.name}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex gap-4">
        <button className="h-8 w-8 flex items-center justify-center rounded-sm border border-border">
          +
        </button>
        <ThemeSwitcher />
        {loginStatus !== "checking" && (
          <button
            onClick={() => {
              if (loginStatus !== "logged") {
                setLoginStatus((prev) =>
                  prev === "logging" ? "unregistered" : "logging",
                );
              } else {
                setShowingPage("profilePage");
              }
            }}
          >
            {loginStatus === "logged" ? "Profile" : "Login"}
          </button>
        )}
      </div>
    </header>
  );
}
