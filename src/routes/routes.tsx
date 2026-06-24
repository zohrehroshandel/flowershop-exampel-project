import type { RouteType } from "../types/route-type";
import { ROUTES } from "./route-path";
import HomePage from "../pages/home/home";
import LoginPage from "../pages/auth/login";
export const routesArray: RouteType[] = [
  {
    path: ROUTES.home,
    element: <HomePage />,
  },
  {
    path: ROUTES.login,
    element: <LoginPage />,
  },
];
