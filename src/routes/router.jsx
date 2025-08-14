import { createBrowserRouter } from "react-router"; // Ensure createBrowserRouter is imported from "react-router-dom"
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/rootLayoutPages/Home";
import ProjectDetailsPage from "../pages/ProjectDetailsPage";

const router = createBrowserRouter([
    // ---------------------------------------------------
    // Root Layout
    // ---------------------------------------------------
    {
        path: "/",
        Component: RootLayout,
        children:[
            {
                path: "/",
                index: true,
                Component: Home
            },
            // Add the new route for project details
            {
                path: "/projects/:projectId", // This path will match /projects/some-id
                Component: ProjectDetailsPage // Render the ProjectDetailsPage component
            }
        ]
    }
]);

export default router;
