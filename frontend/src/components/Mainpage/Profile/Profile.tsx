import { logout } from "@/lib/userLib";
import { useMainContext } from "../../../../app/providers";

export default function Profile() {
  const { user, setUser, setShowingPage, setLoginStatus } = useMainContext();

  return (
    <section className="w-full pt-16">
      {user && (
        <div className="flex flex-col items-center gap-4">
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
          <button
            className="button-colored"
            onClick={() => {
              logout();
              setUser(null);
              setShowingPage("defaultPage");
              setLoginStatus("unregistered");
            }}
          >
            Log out
          </button>
        </div>
      )}
    </section>
  );
}
