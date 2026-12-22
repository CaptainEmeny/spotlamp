import { createHashRouter, RouterProvider, Outlet } from "react-router-dom";

import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Services from "./pages/Services.jsx";
import StylistForm from "./pages/StylistForm.jsx";
import AccountLanding from "./pages/Account-landing.jsx";
import StylistPage from "./pages/StylistPage.jsx"

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx"; 

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer/>
    </>
  );
}

const router = createHashRouter([
  {
    Component: Layout,
    children: [
      { path: "/", Component: Landing },
      { path: "/login", Component: Login },
      { path: "/register", Component: Register },
      { path: "/services", Component: Services },
      { path: "/stylist-register", Component: StylistForm },
      { path: "/stylist/:id", Component: StylistPage },
      // Protected routes
      {Component: ProtectedRoute,
        children: [{ path: "/account-landing", Component: AccountLanding}]
      }
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}