import Home from "./Pages/Home";
import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  // <h1 className="text-4xl font-bold text-red-500">Tailwind is working 🚀</h1>;
  return (
    <div>
      <Home />
      <ToastContainer />
    </div>
  );
}
export default App;
