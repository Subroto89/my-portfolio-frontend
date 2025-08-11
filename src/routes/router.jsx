import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/rootLayoutPages/Home";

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
            }
        ]
    }
]);

export default router;