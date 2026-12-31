import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AuthRoute from "./AuthRoute";
import PrivateRouter from "./PrivateRouter";
import AdminRoute from "./AdminRoute";
import ScrollToTop from "../components/ScrollToTop";
import KvkkText from "../pages/KvkkText";
import { MEMBERSHIP_ENABLED } from "../helper/featureFlags";

// Performance Optimization via Lazy Loading (Code Splitting)
const Home = lazy(() => import("../pages/Home"));
const Properties = lazy(() => import("../pages/Properties"));
const PropertyDetail = lazy(() => import("../pages/PropertyDetail"));
const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const Register = lazy(() => import("../pages/Register"));
const Login = lazy(() => import("../pages/Login"));
const Profile = lazy(() => import("../pages/Profile"));
const MyFavorites = lazy(() => import("../pages/MyFavorites"));
const UserLayout = lazy(() => import('../components/UserLayout'))
const AdminLayout = lazy(() => import("../components/admin/AdminLayout"));
const DashboardHome = lazy(() => import("../pages/admin/DashboardHome"));
const AdminProperties = lazy(() => import("../pages/admin/AdminProperties"));
const AdminPropertyForm = lazy(() => import("../pages/admin/AdminPropertyForm"));
const AdminPropertyDetail = lazy(() => import("../pages/admin/AdminPropertyDetail"));
const AdminCustomers = lazy(() => import("../pages/admin/AdminCustomers"));
const AdminCustomerForm = lazy(() => import("../pages/admin/AdminCustomerForm"));
const AdminCustomerDetail = lazy(() => import("../pages/admin/AdminCustomerDetail"));
const AdminUsers = lazy(() => import("../pages/admin/AdminUsers"));
const AdminUserDetail = lazy(() => import("../pages/admin/AdminUserDetail"));
const NotFound = lazy(() => import("../pages/NotFound"));
const AdminNotFound = lazy(() => import("../pages/admin/AdminNotFound"));

// Loading Fallback Component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen bg-brand-dark">
    <div className="w-10 h-10 border-2 border-slate-700 border-t-brand-gold rounded-full animate-spin"></div>
  </div>
);

const AppRouter = () => {
  return (
    <Router>
      <ScrollToTop/>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<UserLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/properties/:id" element={<PropertyDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/kvkk" element={<KvkkText />} />
            <Route element={<PrivateRouter />}>
              <Route path="/profile/:id" element={<Profile />} />
              <Route path="/favorites" element={<MyFavorites />} />
            </Route>

            <Route element={<AuthRoute />}>
              {MEMBERSHIP_ENABLED && <Route path="/register" element={<Register />} />}
              <Route path="/login" element={<Login />} />
            </Route>

            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardHome />} />

                <Route path="properties" element={<AdminProperties />} />
                <Route path="properties/create" element={<AdminPropertyForm />} />
                <Route path="properties/edit/:id" element={<AdminPropertyForm />} />
                <Route path="properties/detail/:id" element={<AdminPropertyDetail />} />

                <Route path="customers" element={<AdminCustomers />} />
                <Route path="customers/create" element={<AdminCustomerForm />} />
                <Route path="customers/edit/:id" element={<AdminCustomerForm />} />
                <Route path="customers/detail/:id" element={<AdminCustomerDetail />} />

                <Route path="users" element={<AdminUsers />} />
                <Route path="users/detail/:id" element={<AdminUserDetail />} />
                <Route path="*" element={<AdminNotFound />} />
              </Route>
            </Route>
              <Route path="*" element={<NotFound/>}/>
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
};

export default AppRouter;
