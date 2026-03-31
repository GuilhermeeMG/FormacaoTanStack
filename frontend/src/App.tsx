import { Box } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";
import { NotFoundPage } from "./pages/NotFoundPage";
import { MembersPage } from "./pages/MembersPage";
import { ProjectsPaginatedPage } from "./pages/MembersPaginatedPage";
import { ProjectsInfinitePage } from "./pages/ProjectsInfinitePage";
import { MemberPage } from "./pages/MemberPage";
import { CreateMemberPage } from "./pages/CreateMemberPage";
import { ProfilePage } from "./pages/ProfilePage";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <Box minH="100vh" p={6} bg="secondary.50">
      <Navbar />
      <Routes>
        <Route path="/" element={<MembersPage />} />
        <Route path="/projects/paginated" element={<ProjectsPaginatedPage />} />
        <Route path="/projects/infinite" element={<ProjectsInfinitePage />} />
        <Route path="/member/create" element={<CreateMemberPage />} />
        <Route path="/member/:id" element={<MemberPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Box>
  );
}

export default App;
