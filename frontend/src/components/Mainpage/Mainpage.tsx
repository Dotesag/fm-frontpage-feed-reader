import { useMainContext } from "../../../app/page";
import Login from "./Login/Login";

export default function Mainpage() {
  const { loginStatus } = useMainContext();
  return (
    <div className="flex flex-1 min-h-0">
      <div className="flex w-full justify-center py-20 text-2xl">
        Login status: {loginStatus}
      </div>
      <Login />
    </div>
  );
}
