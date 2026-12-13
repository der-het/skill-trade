import { Routes, Route } from "react-router-dom";
// Add with the other page imports
import VideoRoom from "../Pages/VideoRoom";
import LandingPage from "../Pages/LandingPage";
import AdminRoute from "./AdminRoute";
import SessionsPage from "../Pages/SessionsPage";
import Register from "../Pages/Register";
import ChooseRole from "../Regi-com/ChooseRole";
import LearnSkill from "../Regi-com/LearnSkill";
import TeachSkill from "../Regi-com/TeachSkill";
import ExperienceLevel from "../Regi-com/ExperienceLevel";
// Add this import with the others at the top
import MessagesPage from "../Pages/MessagesPage";
import Login from "../Pages/Login";
import About from "../Pages/About";
import Dashboard from "../Pages/Dashboard";
import UserProfile from "../Pages/UserProfile";
import BrowseSkills from "../Pages/BrowseSkills";
import RequestPage from "../Pages/RequestPage";
import Favorites from "../Pages/Favorites";
// import Notification from "../Pages/Notification";
import Settings from "../Pages/Settings";
import ADashbord from "../addmin-pages/pages-a/ADashbord";
import Users from "../addmin-pages/pages-a/Users";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/role" element={<ChooseRole />} />
      <Route path="/teach" element={<TeachSkill />} />
      <Route path="/About" element={<About />} />
      <Route path="/learn" element={<LearnSkill />} />
      <Route path="/exp" element={<ExperienceLevel />} />
      <Route path="/login" element={<Login />} />
      <Route path="/desh" element={<Dashboard />} />
      <Route path="/profile/:id" element={<UserProfile />} />
      <Route path="/browser" element={<BrowseSkills />} />
      <Route path="/requests" element={<RequestPage />} />
      // Add this route alongside the others (after /requests, for example)
      <Route path="/messages" element={<MessagesPage />} />
      <Route path="/sessions" element={<SessionsPage />} />
      <Route path="/video/:sessionId" element={<VideoRoom />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/notifications" element={<Notification />} />
      <Route path="/settings" element={<Settings />} />
      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <ADashbord />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <Users />
          </AdminRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
