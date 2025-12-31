import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    tenantName: '',
    subdomain: '',
    adminEmail: '',
    adminPassword: '',
    adminFullName: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/register-tenant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Success! Redirect to login
      alert('Registration successful! Please login.');
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Register Company</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Company Name"
            className="w-full p-2 border rounded"
            onChange={(e) => setFormData({...formData, tenantName: e.target.value})}
            required
          />
          <input
            type="text"
            placeholder="Subdomain (e.g., demo)"
            className="w-full p-2 border rounded"
            onChange={(e) => setFormData({...formData, subdomain: e.target.value.toLowerCase()})}
            required
          />
          <input
            type="text"
            placeholder="Admin Full Name"
            className="w-full p-2 border rounded"
            onChange={(e) => setFormData({...formData, adminFullName: e.target.value})}
            required
          />
          <input
            type="email"
            placeholder="Admin Email"
            className="w-full p-2 border rounded"
            onChange={(e) => setFormData({...formData, adminEmail: e.target.value})}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
            onChange={(e) => setFormData({...formData, adminPassword: e.target.value})}
            required
          />
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            Register
          </button>
        </form>
        
        <div className="mt-4 text-center">
          <Link to="/" className="text-sm text-blue-500 hover:underline">
            Already have an account? Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;