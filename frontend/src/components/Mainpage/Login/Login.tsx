import Image from "next/image";
import { useMainContext } from "../../../../app/page";
import { useTheme } from "next-themes";
import { useState } from "react";

export default function Login() {
  const { theme } = useTheme();
  const { loginStatus, setLoginStatus } = useMainContext();
  const [loginMode, setLoginMode] = useState<"login" | "register">("login");

  return (
    <section
      className={`border-l relative bg-bg-secondary h-full border-border duration-400 flex gap-10 flex-col items-center py-28 overflow-hidden 
        ${loginStatus === "logging" ? "w-180 opacity-100" : "w-0 invisible opacity-0"}`}
    >
      <div className="flex text-2xl w-full max-w-80 justify-center px-10">
        <h2>{loginMode === "login" ? "Login" : "Register"}</h2>
      </div>

      <form className="flex flex-col w-full gap-5 max-w-80">
        <input className="loginInput" placeholder="Name" />
        {loginMode === "register" && (
          <input className="loginInput" placeholder="Email" type="email" />
        )}
        <div className="flex flex-col gap-1.5">
          <input
            className="loginInput"
            placeholder="Password"
            type="password"
          />
          {loginMode === "login" && <p className="text-sm text-text-tertiary pl-2">Forgot password?</p>}
        </div>
        {loginMode === "register" && (
          <input
            className="loginInput"
            placeholder="Repeat password"
            type="password"
          />
        )}
        <button className="bg-bg-tertiary py-2 my-3 rounded-md">Next</button>
        <div className="w-full flex justify-center text-base text-nowrap">
          {loginMode === "login" ? (
            <p>
              Don't have an account?{" "}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setLoginMode("register");
                }}
                className="text-accent hover:text-accent-hover duration-100"
              >
                Register
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setLoginMode("login");
                }}
                className="text-accent hover:text-accent-hover duration-100"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </form>
      <button
        onClick={() => {
          setLoginStatus("unregistered");
        }}
      >
        <Image
          src={
            theme === "light"
              ? "/images/light/icon-cross.svg"
              : "/images/dark/icon-cross.svg"
          }
          alt=""
          width={512}
          height={512}
          draggable={false}
          className="w-10 h-10 absolute left-5 top-5"
        />
      </button>
    </section>
  );
}
