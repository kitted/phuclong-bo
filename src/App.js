import { lazy, Suspense, useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
// react-router components
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// @mui material components
import CssBaseline from "@mui/material/CssBaseline";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";

// Soft UI Dashboard PRO React example components
import Sidenav from "examples/Sidenav";

// Soft UI Dashboard PRO React themes

// Phuc Long Warehouse App routes
import routes from "routes";

// Soft UI Dashboard PRO React contexts
import { useSoftUIController } from "context";

// Images
import "./assets/style/custom.css";
import "./assets/style/workspace.css";
import "./assets/style/workspace-controls.css";
import "./assets/style/workspace-data.css";
import "./assets/style/workspace-surfaces.css";
import "./assets/style/workspace-finish.css";
import { useSelector } from "react-redux";
import { authSelector } from "redux/selector";
import { ToastContainer } from "react-toastify";
import StaffMobileNav from "components/StaffMobileNav";
import AdminTouchNavigation from "components/AdminTouchNavigation";
import ResponsiveTableCards from "components/ResponsiveTableCards";
import useAutoRefreshUser from "hook/useAutoRefreshUser";
import WorkspaceNavigationProvider from "components/WorkspaceNavigation";
import { WorkspaceAppearanceProvider } from "components/WorkspaceAppearance";
import RegionLoadingState from "components/RegionLoadingState";

const Illustration = lazy(() => import("layouts/authentication/sign-in/illustration"));
const ForgotPassword = lazy(() => import("layouts/authentication/reset-password/illustration"));
const ChangePassword = lazy(() => import("layouts/authentication/change-password"));
const AccessDenied = lazy(() => import("layouts/authentication/error/AccessDenied"));

export default function App() {
  useAutoRefreshUser();
  const [controller] = useSoftUIController();
  const { direction, layout } = controller;
  const { pathname } = useLocation();
  const { user } = useSelector(authSelector);
  const normalizedRole = String(user?.role || "").toLowerCase();
  const hasAccessToken = Boolean(localStorage.getItem("access_token"));
  const isAuthenticated = hasAccessToken && ["admin", "staff"].includes(normalizedRole);
  const adminTouchActive =
    isAuthenticated &&
    normalizedRole === "admin" &&
    layout === "dashboard" &&
    !pathname.startsWith("/user/") &&
    pathname !== "/access-denied";

  // Setting the dir attribute for the body element
  useEffect(() => {
    document.body.setAttribute("dir", direction);
  }, [direction]);

  useEffect(() => {
    document.body.classList.toggle("admin-touch-ui", adminTouchActive);
    return () => document.body.classList.remove("admin-touch-ui");
  }, [adminTouchActive]);

  // Setting page scroll to 0 when changing the route
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
  }, [pathname]);

  const getRoutes = (allRoutes) =>
    allRoutes.map((route) => {
      if (!route.permission?.includes(normalizedRole)) return null;
      if (route.collapse) {
        return getRoutes(route.collapse);
      }

      if (route.route) {
        return <Route exact path={route.route} element={route.component} key={route.key} />;
      }

      return null;
    });

  // const sendRequest = async () => {
  //   try {
  //     await axios.get(`${process.env.REACT_APP_API_URL}/auth/me`);
  //   } catch (error) {
  //     console.error("Error sending request:", error);
  //   }
  // };

  // UseEffect để gửi request mỗi 14 phút
  // useEffect(() => {
  //   if (!user) return; // Nếu chưa đăng nhập thì không gửi request

  //   const interval = setInterval(() => {
  //     sendRequest(); // Gửi request mỗi 14 phút
  //   }, 840000); // 14 phút = 14 * 60 * 1000 ms

  //   // Gửi ngay khi lần đầu tiên render (nếu cần)
  //   sendRequest();

  //   // Cleanup khi component unmount
  //   return () => {
  //     clearInterval(interval); // Dọn dẹp interval khi component unmount
  //   };
  // }, [user]); // Gửi request khi user thay đổi (login/logout)

  return (
    <WorkspaceAppearanceProvider>
      <CssBaseline />
      <WorkspaceNavigationProvider routes={routes} role={isAuthenticated ? normalizedRole : ""}>
        {isAuthenticated && layout === "dashboard" && pathname !== "/staff-home" && (
          <SoftBox display={normalizedRole === "admin" ? { xs: "none", xl: "block" } : "block"}>
            <Sidenav role={normalizedRole} />
          </SoftBox>
        )}
        <Suspense
          fallback={
            <SoftBox
              p={2}
              sx={{
                ml:
                  isAuthenticated && layout === "dashboard" && pathname !== "/staff-home"
                    ? { xs: 0, xl: "272px" }
                    : 0,
              }}
            >
              <RegionLoadingState label="Đang tải màn hình…" minHeight={250} rows={3} />
            </SoftBox>
          }
        >
          <Routes>
            {!isAuthenticated ? (
              <>
                <Route
                  path="/dashboards/forgot-password"
                  element={<ForgotPassword />}
                  key="forgot-password"
                />
                <Route path="*" element={<Illustration />} key="sign-in" />
              </>
            ) : (
              <>
                {getRoutes(routes)}
                <Route exact path="/access-denied" element={<AccessDenied />} />
                <Route exact path="/user/change-password" element={<ChangePassword />} />
                <Route
                  path="*"
                  element={
                    <Navigate to={normalizedRole === "staff" ? "/staff-home" : "/dashboards"} />
                  }
                />
              </>
            )}
          </Routes>
        </Suspense>
        {isAuthenticated && normalizedRole === "staff" && <StaffMobileNav />}
        {adminTouchActive && <AdminTouchNavigation />}
        {isAuthenticated && <ResponsiveTableCards />}
        <ToastContainer autoClose={5000} className="bo-toast-container" />
      </WorkspaceNavigationProvider>
    </WorkspaceAppearanceProvider>
  );
}
