import { useContext } from 'react';
import { Link } from 'react-router-dom'; // <--- 1. Import Link
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow p-4 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <h1 className="text-xl font-bold text-gray-800">SaaS Dashboard</h1>
          
          {/* 2. Added Projects Link Here */}
          <div className="hidden md:flex space-x-4">
            <Link 
              to="/projects" 
              className="text-gray-600 hover:text-blue-600 font-medium transition"
            >
              Projects
            </Link>
            {/* You can add more links here later like "Tasks" or "Users" */}
          </div>
        </div>

        <button 
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </nav>

      <div className="p-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Overview</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* User Info Card */}
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
            <h3 className="text-xl font-bold mb-4 text-gray-700">User Profile</h3>
            <div className="space-y-3">
              <p><span className="font-semibold text-gray-600">User ID:</span> <span className="text-gray-800">{user?.id}</span></p>
              <p><span className="font-semibold text-gray-600">Role:</span> <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">{user?.role}</span></p>
              <p><span className="font-semibold text-gray-600">Tenant ID:</span> <span className="text-gray-800">{user?.tenantId}</span></p>
            </div>
          </div>

          {/* 3. Added Quick Access Card for Projects */}
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2 text-gray-700">Projects</h3>
              <p className="text-gray-600 mb-4">Manage your team's projects, track progress, and assign tasks.</p>
            </div>
            <Link 
              to="/projects" 
              className="inline-block text-center bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              Go to Projects &rarr;
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;