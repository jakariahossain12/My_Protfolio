import { createBrowserRouter } from "react-router";
import MaineLayout from "../Layout/MaineLayout";
import ProjectDetails from "../components/ProjectDetails";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: MaineLayout,
  },
  {
      path: "ProjectDetails/:id",
      Component:ProjectDetails
  },
]);