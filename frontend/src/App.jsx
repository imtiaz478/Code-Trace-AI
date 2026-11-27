import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import ProjectUpload from "./pages/ProjectUpload";
import MyProjects from "./pages/MyProjects";
import RequirementAnalysis from "./pages/RequirementAnalysis";
import DependencyAnalysis from "./pages/DependencyAnalysis";
import ImpactAnalysis from "./pages/ImpactAnalysis";
import ProjectDetails from "./pages/ProjectDetails";
import Settings from "./pages/Settings";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/upload" element={<ProjectUpload />} />
        <Route path="/projects" element={<MyProjects />} />
        <Route
          path="/requirements"
          element={<RequirementAnalysis />}
        />
        <Route
          path="/dependencies"
          element={<DependencyAnalysis />}
        />

        <Route
  path="/impact"
  element={<ImpactAnalysis />}
/>

<Route
  path="/projects/:id"
  element={<ProjectDetails />}
/>
<Route
  path="/settings"
  element={<Settings />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;