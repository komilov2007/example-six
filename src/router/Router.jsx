import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/ProtectedRoute";

import Dashboard from "../pages/dashboard/Dashboard";
import Asosiy from "../pages/Asosiy";
import Managerlar from "../pages/Managerlar";
import Adminlar from "../pages/Adminlar";
import Ustozlar from "../pages/Ustozlar";
import Studentlar from "../pages/Studentlar";
import Guruhlar from "../pages/Guruhlar";
import Kurslar from "../pages/Kurslar";
import Payment from "../pages/Payment";
import Sozlamalar from "../pages/Sozlamalar";
import Profile from "../pages/Profile";

export default function Router() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="asosiy" element={<Asosiy />} />
        <Route path="managerlar" element={<Managerlar />} />
        <Route path="adminlar" element={<Adminlar />} />
        <Route path="ustozlar" element={<Ustozlar />} />
        <Route path="studentlar" element={<Studentlar />} />
        <Route path="guruhlar" element={<Guruhlar />} />
        <Route path="kurslar" element={<Kurslar />} />
        <Route path="payment" element={<Payment />} />
        <Route path="sozlamalar" element={<Sozlamalar />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}
