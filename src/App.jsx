import Home from "./Home.jsx";
import Calculator from "./components/Work/CalculatorApp.jsx";
import ToDo from "./components/Work/Todo.jsx";
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import CalculatorApp from "./components/Work/CalculatorApp.jsx";
function App() {
    const router = createBrowserRouter([
      {
        path:"/",
        element:<Home />, 
      }
    ]);
    return (
      <>
      <RouterProvider router={router} />
      
      
      </>
    );
   
}

export default App
