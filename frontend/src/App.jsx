import { Routes, Route } from "react-router-dom";

import Login from "./pages/Register";
import Register from "./pages/Login";
import Dashboard from "./pages/Dashboord";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;