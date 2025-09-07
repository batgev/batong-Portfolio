import Home from "./Home.jsx";
import Calculator from "./components/Work/CalculatorApp.jsx";
import ToDo from "./components/Work/Todo.jsx";
import { createHashRouter,RouterProvider } from "react-router-dom";
import CalculatorApp from "./components/Work/CalculatorApp.jsx";
function App() {
    const router = createHashRouter([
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
