import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Complaints from "./pages/Complaints";
import MapPage from "./pages/MapPage";
import Analytics from "./pages/Analytics";
import Support from "./pages/Support";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddComplaint from "./pages/AddComplaint"; // 🔥 ADD THIS

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
          <Layout><Dashboard /></Layout>
        } />

        <Route path="/complaints" element={
          <Layout><Complaints /></Layout>
        } />

        {/* 🔥 ADD THIS ROUTE */}
        <Route path="/add" element={
          <Layout><AddComplaint /></Layout>
        } />

        <Route path="/map" element={
          <Layout><MapPage /></Layout>
        } />

        <Route path="/analytics" element={
          <Layout><Analytics /></Layout>
        } />

        <Route path="/support" element={
          <Layout><Support /></Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;