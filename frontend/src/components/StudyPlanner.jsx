import React, { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../api/taskApi';

const StudyPlanner = () => {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    description: '',
    date: '',
    duration: 60,
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newTask = await createTask(formData);
      setTasks([...tasks, newTask]);
      setFormData({ title: '', subject: '', description: '', date: '', duration: 60 });
    } catch (error) {
      console.error('Failed to create task', error);
    }
  };

  const handleToggleComplete = async (taskId, currentStatus) => {
    try {
      const updatedTask = await updateTask(taskId, { isCompleted: !currentStatus });
      setTasks(tasks.map((task) => (task._id === taskId ? updatedTask : task)));
    } catch (error) {
      console.error('Failed to update task', error);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await deleteTask(taskId);
      setTasks(tasks.filter((task) => task._id !== taskId));
    } catch (error) {
      console.error('Failed to delete task', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  // Derived Statistics
  const completedTasks = tasks.filter(task => task.isCompleted);
  const pendingTasks = tasks.filter(task => !task.isCompleted);
  const totalDuration = tasks.reduce((sum, task) => sum + (Number(task.duration) || 0), 0);
  const completedDuration = completedTasks.reduce((sum, task) => sum + (Number(task.duration) || 0), 0);

  // Filtering Logic
  const displayTasks = tasks.filter(task => {
    if (filter === 'Pending') return !task.isCompleted;
    if (filter === 'Completed') return task.isCompleted;
    return true; // 'All'
  });

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200 bg-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">My Study Planner</h2>
          <p className="text-sm text-gray-500 mt-1">Organize and track your study sessions.</p>
        </div>
        
        {/* Statistics Summary */}
        <div className="flex gap-4 text-sm bg-white p-3 rounded-md shadow-sm border border-gray-100">
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total</p>
              <p className="font-bold text-indigo-600">{tasks.length}</p>
            </div>
            <div className="w-px bg-gray-200"></div>
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Pending</p>
              <p className="font-bold text-amber-500">{pendingTasks.length}</p>
            </div>
            <div className="w-px bg-gray-200"></div>
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Hours</p>
              <p className="font-bold text-emerald-600">{Math.round(completedDuration / 60 * 10) / 10} / {Math.round(totalDuration / 60 * 10) / 10}</p>
            </div>
        </div>
      </div>
      
      <div className="p-6">
        <form onSubmit={handleSubmit} className="mb-8 bg-indigo-50/50 p-5 rounded-lg border border-indigo-100">
          <h4 className="text-md font-semibold text-indigo-900 mb-4">Add a New Study Task</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input name="title" placeholder="Task Title (e.g., Read Ch 4)" value={formData.title} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            <input name="subject" placeholder="Subject (e.g., Biology)" value={formData.subject} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            <input name="date" type="date" value={formData.date} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            <input name="duration" type="number" placeholder="Duration (min)" value={formData.duration} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <textarea name="description" placeholder="Description or notes (optional)" value={formData.description} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 mb-4" rows="2" />
          <button type="submit" className="w-full md:w-auto px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
            Add Task
          </button>
        </form>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Your Tasks</h3>
            {/* Filter Toggle */}
            <div className="flex bg-gray-100 p-1 rounded-md">
              {['All', 'Pending', 'Completed'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 text-sm font-medium rounded ${filter === f ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {displayTasks.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
              <p className="text-gray-500">
                {tasks.length === 0 
                  ? "No study tasks scheduled yet. Add one above to get started!" 
                  : `No ${filter.toLowerCase()} tasks found.`}
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {displayTasks.map((task) => (
                <li key={task._id} className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border transition-all ${task.isCompleted ? 'bg-gray-50 border-gray-200 opacity-75' : 'bg-white border-indigo-100 shadow-sm hover:shadow'}`}>
                  <div className={`flex-1 mb-3 sm:mb-0 ${task.isCompleted ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    <div className="flex items-center gap-2">
                      <strong className="text-lg">{task.title}</strong>
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800 border border-indigo-200">
                        {task.subject}
                      </span>
                    </div>
                    <div className={`text-sm mt-1 ${task.isCompleted ? 'text-gray-400' : 'text-gray-500'}`}>
                      🗓️ {new Date(task.date).toLocaleDateString()} ⏱️ {task.duration} mins
                    </div>
                    {task.description && <p className={`mt-2 text-sm ${task.isCompleted ? 'text-gray-400' : 'text-gray-600'}`}>{task.description}</p>}
                  </div>
                  
                  <div className="flex items-center gap-2 sm:ml-4">
                    <button onClick={() => handleToggleComplete(task._id, task.isCompleted)} className={`px-3 py-1.5 text-sm font-medium rounded-md border transition-colors ${task.isCompleted ? 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50' : 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'}`}>
                      {task.isCompleted ? 'Undo' : 'Complete ✓'}
                    </button>
                    <button onClick={() => handleDelete(task._id)} className="px-3 py-1.5 text-sm font-medium rounded-md bg-white border border-red-200 text-red-600 hover:bg-red-50 transition-colors">
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudyPlanner;