import { useMainContext } from "../../../app/providers";
import ErrorPage from "./CommonPages/ErrorPage/ErrorPage";
import LoadingPage from "./CommonPages/LoadingPage/LoadingPage";
import FeedPage from "./FeedPage/FeedPage";
import Login from "./Login/Login";
import Profile from "./Profile/Profile";

export default function Mainpage() {
  const { loginStatus, showingPage, error } = useMainContext();
  return (
    <div className="flex flex-1 min-h-0">
      <div className="flex flex-1 min-h-0">
        {showingPage === "profilePage" && <Profile />}
        {showingPage === "defaultPage" && (
          <div className="flex w-full justify-center py-20 text-2xl">
            Login status: {loginStatus}
          </div>
        )}
        {showingPage === "loadingPage" && (
          <div className="mt-16 w-full">
            <LoadingPage />
          </div>
        )}
        {showingPage === "errorPage" && (
          <div className="mt-16 w-full">
            <ErrorPage error={error} />
          </div>
        )}
        {showingPage === "feedPage" && <FeedPage />}
      </div>
      <Login />
    </div>
  );
}
