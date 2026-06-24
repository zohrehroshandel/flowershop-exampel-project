import { useRoutes } from "react-router-dom";
import "./App.css";
// import HomePage from "./pages/home/home";
import {routesArray} from "./routes/routes"
function App() {
  const routes = useRoutes(routesArray);
  return routes;
}

export default App;
