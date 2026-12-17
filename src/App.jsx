import { Navigate, Route, Routes } from "react-router-dom";
import AdminRoute from "./components/auth/AdminRoute";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Layout from "./components/layout/Layout";
import AboutUs from "./pages/AboutUs";
import Admin from "./pages/Admin";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import Donate from "./pages/Donate";
import Founder from "./pages/Founder";
import GetInvolved from "./pages/GetInvolved";
import Home from "./pages/Home";
import Impact from "./pages/Impact";
import NewsGallery from "./pages/NewsGallery";
import NotFound from "./pages/NotFound";
import ProgramDetail from "./pages/ProgramDetail";
import Programs from "./pages/Programs";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<AboutUs />} />
        <Route path="founder" element={<Founder />} />
        <Route path="programs" element={<Programs />} />
        <Route path="programs/:slug" element={<ProgramDetail />} />
        <Route path="impact" element={<Impact />} />
        <Route path="news" element={<NewsGallery />} />
        <Route path="gallery" element={<NewsGallery />} />
        <Route path="get-involved" element={<GetInvolved />} />
        <Route path="donate" element={<Donate />} />
        <Route path="contact" element={<Contact />} />
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route
        path="admin"
        element={
          <AdminRoute>
            <Admin />
          </AdminRoute>
        }
      />
      <Route path="admin/*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
