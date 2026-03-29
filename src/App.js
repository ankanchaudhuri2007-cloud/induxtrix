import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import InventoryPage from "./InventoryPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/inventory" element={<InventoryPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
