import { Outlet } from "react-router-dom";
import PublicNavbar from "../components/navigation/PublicNavbar";

function PublicLayout() {
  return (
    <>
      <PublicNavbar />
      <Outlet />
    </>
  );
}

export default PublicLayout;