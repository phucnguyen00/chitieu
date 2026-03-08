import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Chitieu from "../pages/Chitieu";
import Lichsu from "../pages/lichsu";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, 
    children: [
      {
        index: true,   // Trang chủ
        element: <Home />
      },
      {
        path: "login",
        element: <Login />
      },
      {
        path: "register",
        element: <Register />
      },
      {
        path: "chitieu",
        element: <Chitieu />
      },
      {
        path: "lichsu",
        element: <Lichsu />
      }
    ]
  }
]);

export default router;