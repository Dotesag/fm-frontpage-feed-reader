import Image from "next/image";
import { useMainContext } from "../../../../app/page";
import { useTheme } from "next-themes";
import React, { useState } from "react";

export default function Login() {
  const { theme } = useTheme();
  const { loginStatus, setLoginStatus } = useMainContext();
  const [loginMode, setLoginMode] = useState<"login" | "register">("login");
  const [error, setError] = useState<string | null>();

  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  async function handleRegistrationSubmit() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      setLoginStatus("logged");
      setError(null);
    } else {
      setError(
        typeof data.detail === "string"
          ? data.detail
          : "Incorrect email or password",
      );
    }
  }

  async function handleLoginSubmit() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (res.ok) {
      setLoginStatus("logged");
      setError(null);
    } else {
      setError(
        typeof data.detail === "string"
          ? data.detail
          : "Incorrect username or password",
      );
    }
  }

  return (
    <section
      className={`border-l relative bg-bg-secondary h-full border-border duration-400 flex gap-10 flex-col items-center py-28 overflow-hidden 
        ${loginStatus === "logging" || loginStatus === "registering" ? "w-180 opacity-100" : "w-0 invisible opacity-0"}`}
    >
      <div className="flex text-2xl w-full max-w-80 justify-center px-10">
        <h2>{loginMode === "login" ? "Login" : "Register"}</h2>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (loginMode === "register") {
            handleRegistrationSubmit();
          } else if (loginMode === "login") {
            handleLoginSubmit();
          }
        }}
        className="flex flex-col w-full gap-5 max-w-80"
      >
        <input
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          className="loginInput"
          placeholder="Name"
        />
        {loginMode === "register" && (
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            className="loginInput"
            placeholder="Email"
            type="email"
          />
        )}
        <div className="flex flex-col gap-1.5">
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="loginInput"
            placeholder="Password"
            type="password"
          />
          {/* {loginMode === "login" && (
            <p className="text-sm text-text-tertiary pl-2">Forgot password?</p>
          )} */}
          {loginMode === "login" && (
            <div
              className={`${error ? "opacity-100" : "opacity-0"} h-6 text-sm pl-2 text-error text-nowrap duration-100`}
            >
              {error}
            </div>
          )}
        </div>

        {loginMode === "register" && (
          <div>
            <input
              className="loginInput"
              placeholder="Repeat password"
              type="password"
            />
            <div
              className={`${error ? "opacity-100" : "opacity-0"} h-6 text-sm pl-2 text-error text-nowrap duration-100`}
            >
              {error}
            </div>
          </div>
        )}

        <button className="bg-bg-tertiary py-2 my-3 rounded-md duration-200">
          Next
        </button>

        <div className="w-full flex justify-center text-base text-nowrap">
          {loginMode === "login" ? (
            <p>
              Don't have an account?{" "}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setError(null);
                  setLoginMode("register");
                  setLoginStatus("registering");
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
                  setError(null);
                  setLoginMode("login");
                  setLoginStatus("logging");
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
