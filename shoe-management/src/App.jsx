import { Route, Routes } from "react-router-dom";
import "./App.css";
import ShoeManagement from "./pages/ShoeManagement";

function App() {
  return (
    <>
      <Routes >
        <Route path="/" element={<ShoeManagement />} />
      </Routes>
    </>
  );
}

export default App;
