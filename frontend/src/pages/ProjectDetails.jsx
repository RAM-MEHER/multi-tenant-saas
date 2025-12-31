import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';

const ProjectDetails = () => {
  const { projectId } = useParams(); // Get ID from URL
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState({ title: '', priority: 'medium' });

  // 1. Fetch Tasks
  const fetchTasks = async () => {
    try {
      const { data } = await api.get(`/projects/${projectId}/tasks`);
      setTasks(data.data.tasks);
    } catch (err) {
      console.error('Failed to load tasks', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  // 2. Add New Task
  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/projects/${projectId}/tasks`, newTask);
      setNewTask({ title: '', priority: 'medium' });
      fetchTasks(); // Refresh list
    } catch (err) {
      alert('Error adding task');
    }
  };

  // 3. Toggle Task Status
  const toggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'todo' : 'completed';
    try {
      // Optimistic update (update UI immediately)
      setTasks(tasks.map(t => t.id === task.id ? { ...t, status: newStatus } : t));
      await api.patch(`/tasks/${task.id}/status`, { status: newStatus });
    } catch (err) {
      fetchTasks(); // Revert on error
    }
  };

  if (loading) return <div className="p-8">Loading tasks...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <Link to="/projects" className="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Projects</Link>
      
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Project Tasks</h2>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="bg-white p-4 rounded shadow mb-8 flex gap-4">
        <input 
          type="text" 
          placeholder="New task title..." 
          className="flex-1 border p-2 rounded"
          value={newTask.title}
          onChange={(e) => setNewTask({...newTask, title: e.target.value})}
          required
        />
        <select 
          className="border p-2 rounded"
          value={newTask.priority}
          onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">Add</button>
      </form>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white p-4 rounded shadow border-l-4 border-l-blue-500 flex justify-between items-center">
            <div>
              <h4 className={`text-lg ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                {task.title}
              </h4>
              <span className={`text-xs px-2 py-1 rounded ${
                task.priority === 'high' ? 'bg-red-100 text-red-800' : 'bg-gray-100'
              }`}>
                {task.priority}
              </span>
            </div>
            <button 
              onClick={() => toggleStatus(task)}
              className={`px-3 py-1 rounded text-sm ${
                task.status === 'completed' ? 'bg-gray-200 text-gray-600' : 'bg-blue-100 text-blue-600'
              }`}
            >
              {task.status === 'completed' ? 'Undo' : 'Mark Done'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetails;