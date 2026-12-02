import { getUser } from "@/lib/userLib";
import type { User } from "@/types/user";
import { use, useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState<User | null>();
  const [error, setError] = useState<string | null>();

  async function userRequest() {
    try {
      const user = await getUser();
      setUser(user);
    } catch (error) {
      setError(error);
    }
  }

  useEffect(() => {
    userRequest();
  }, []);

  return (
    <section className="flex w-full justify-center pt-16">
      {user && (
        <div className="flex gap-10">
          <div className="w-40 h-40 bg-green-500 rounded-full flex items-center justify-center text-3xl">
            GH
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-xl">{user?.username}</p>
            <p className="">
              ID: <span>{user?.id}</span>
            </p>
            <p>{user?.email}</p>
          </div>
        </div>
      )}
      {!user && (
          <p className="text-2xl">Loading...</p>
      )}
      <p
        className={`${error ? "opacity-100" : "opacity-0"} h-6 text-sm pl-2 text-error text-nowrap duration-100`}
      >
        {error}
      </p>
    </section>
  );
}
