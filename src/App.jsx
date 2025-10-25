import { useEffect } from "react";
import { useRoutes } from "react-router-dom";
import { publicRoutes, privateRoutes } from "./routes/routes";
import { IsLogin } from "./pages";

function App() {
  const publicRouteElements = publicRoutes?.map((route) => ({
    path: route.path,
    element: route.element,
  }));
  const privateRouteElements = privateRoutes?.map((route) => ({
    path: route.path,
    element: <IsLogin>{route.element}</IsLogin>,
  }));

  const allRoutes = [...publicRouteElements, ...privateRouteElements];

  const routing = useRoutes(allRoutes);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return <div>{routing}</div>;
}

export default App;
