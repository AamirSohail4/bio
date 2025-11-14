import { Header } from "./Header";
import { Outlet } from "react-router-dom"; // To render the nested routes

export const FrontendLayout = () => {
  return (
    <div className="bg-[#F9FAFB] h-screen">
      <Header />
      {/* This will render the child route content like Home */}
      <Outlet />
    </div>
  );
};
