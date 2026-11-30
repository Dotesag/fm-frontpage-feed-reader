import { useMainContext } from "../../../app/page";
import Login from "./Login/Login";
import Profile from "./Profile/Profile";

export default function Mainpage() {
  const { loginStatus, showingPage } = useMainContext();
  return (
    <div className="flex flex-1 min-h-0">
      {showingPage === "profile" ? (
        <Profile />
      ) : (
        <div className="flex w-full justify-center py-20 text-2xl">
          Login status: {loginStatus}
        </div>
      )}
      <Login />
    </div>
  );
}
