import React, { useEffect } from "react";
import Navbar from "./Navbar";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import { useSelector } from "react-redux";
import useFavoritesCall from "../hooks/useFavoritesCall";

const UserLayout = () => {
  const { token } = useSelector((state) => state.auth);
  const { getMyFavorites } = useFavoritesCall();
  const { pathname } = useLocation();
  const isAdminPage = pathname.startsWith("/admin");
  const isContactPage = pathname === "/contact";

  useEffect(() => {
    if (token) {
      getMyFavorites();
    }
  }, [token]);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      {/* No footer in the admin panel; compact footer on the contact page */}
      {!isAdminPage && <Footer isCompact={isContactPage} />}
    </>
  );
};

export default UserLayout;
