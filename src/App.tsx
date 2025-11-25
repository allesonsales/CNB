import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/home/home";
import Consulta from "./pages/consulta/Consulta";

function App() {
  return (
    <>
      <div className="appContainer">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/consulta/:registro" element={<Consulta />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
