import {
  createBrowserRouter,
} from "react-router-dom";
import RegionFilterPage, {
  loader as regionLoader,
} from "./pages/RegionFilterPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RegionFilterPage />,
    loader: regionLoader,
  },
]);