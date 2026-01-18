import { createBrowserRouter } from "react-router-dom";
import App from "../App";

import Home from "../pages/Home";
import About from "../pages/About";
import Inform from "../pages/Inform";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <Home /> },
            { path: "about", element: <About /> },
            { path: "Inform", element: <Inform /> },
        ],
    },
]);

export default router;
