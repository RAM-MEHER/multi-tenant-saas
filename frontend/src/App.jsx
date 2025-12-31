import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react'; // <-- FIX: Import this from React
import AuthContext, { AuthProvider } from './context/AuthContext'; // <-- FIX: Import both exports here
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Register from './pages/Register';
// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="p-4">Loading...</div>;
  
  // If not logged in, force redirect to Login
  if (!user) return <Navigate to="/login" />;

  return children;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route 
  path="/projects/:projectId" 
  element={
    <ProtectedRoute>
      <ProjectDetails />
    </ProtectedRoute>
  } 
/>
          <Route 
  path="/projects" 
  element={
    <ProtectedRoute>
      <Projects />
    </ProtectedRoute>
  } 
/>
          <Route path="/login" element={<Login />} />
          
          {/* Protected Dashboard Route */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;