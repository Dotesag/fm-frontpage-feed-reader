import { getUser } from "@/lib/userLib";
import type { User } from "@/types/user";
import { useEffect, useState } from "react";
import LoadingPage from "../LoadingPage/LoadingPage";
import ErrorPage from "../ErrorPage/ErrorPage";

export default function Profile() {
  const [user, setUser] = useState<User | null>();
  const [loadingState, setLoadingState] = useState<
    "success" | "error" | "loading" | null
  >(null);
  const [error, setError] = useState<string | null>(null);

  async function userRequest() {
    try {
      setLoadingState("loading");
      const user = await getUser();
      setUser(user);
      setLoadingState("success");
    } catch (error) {
      setLoadingState("error");
      setError(
        error instanceof Error ? error.message : "Could not load Profile",
      );
    }
  }

  useEffect(() => {
    userRequest();
  }, []);

  return (
    <section className="w-full">
      {loadingState === "success" && user && (
        <div className="flex gap-10 justify-center w-full">
          <div className="w-40 h-40 bg-green-500 rounded-full flex items-center justify-center text-3xl">
            GH
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-xl">{user.username}</p>
            <p className="">
              ID: <span>{user.id}</span>
            </p>
            <p>{user.email}</p>
          </div>
        </div>
      )}
      {loadingState === "loading" && <LoadingPage />}
      {loadingState === "error" && error && <ErrorPage error={error} />}
    </section>
  );
}
