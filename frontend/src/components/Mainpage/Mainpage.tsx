import { useMainContext } from "../../../app/page";
import ErrorPage from "./CommonPages/ErrorPage/ErrorPage";
import LoadingPage from "./CommonPages/LoadingPage/LoadingPage";
import Login from "./Login/Login";
import Profile from "./Profile/Profile";

export default function Mainpage() {
  const { loginStatus, showingPage, error } = useMainContext();
  return (
    <div className="flex flex-1 min-h-0">
      <div className="mt-16 flex flex-1 min-h-0">
        {showingPage === "profilePage" && <Profile />}
        {showingPage === "defaultPage" && (
          <div className="flex w-full justify-center py-20 text-2xl">
            Login status: {loginStatus}
          </div>
        )}
        {showingPage === "loadingPage" && <LoadingPage />}
        {showingPage === "errorPage" && <ErrorPage error={error} />}
      </div>
      <Login />
    </div>
  );
}
