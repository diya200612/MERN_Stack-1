import { useState, useEffect } from 'react';
import { getTasks } from '../api/taskApi';

const Focus = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedTaskId, setSelectedTaskId] = useState('');
  
  const [timeLeft, setTimeLeft] = useState(25 * 60); // Default 25 min Pomodoro
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('focus'); // focus, shortBreak, longBreak

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data.filter(t => !t.isCompleted));
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    }
  };

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      // Play a sound or notification here ideally
      alert(`Time for a ${mode === 'focus' ? 'break' : 'focus session'}!`);
      if (mode === 'focus') switchMode('shortBreak');
      else switchMode('focus');
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const switchMode = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
    if (newMode === 'focus') setTimeLeft(25 * 60);
    if (newMode === 'shortBreak') setTimeLeft(5 * 60);
    if (newMode === 'longBreak') setTimeLeft(15 * 60);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const activeTask = tasks.find(t => t._id === selectedTaskId);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Focus Room</h1>
      <p className="text-gray-500 mb-8 text-center max-w-md">Eliminate distractions and execute your study plan using the Pomodoro technique.</p>

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        
        {/* Mode Selector */}
        <div className="flex bg-indigo-50 p-2">
          {['focus', 'shortBreak', 'longBreak'].map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`flex-1 py-3 text-sm font-medium rounded-lg transition-colors ${mode === m ? 'bg-white text-indigo-700 shadow-sm border border-indigo-100' : 'text-gray-600 hover:bg-indigo-100/50 hover:text-indigo-800'}`}
            >
              {m === 'focus' ? 'Pomodoro' : m === 'shortBreak' ? 'Short Break' : 'Long Break'}
            </button>
          ))}
        </div>

        {/* Timer Display */}
        <div className="p-10 flex flex-col items-center">
          <div className="text-8xl font-black text-indigo-900 tracking-tighter mb-8 font-mono">
            {formatTime(timeLeft)}
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={toggleTimer} 
              className={`px-10 py-4 rounded-full text-lg font-bold shadow-md transition-transform transform active:scale-95 ${isRunning ? 'bg-white text-rose-500 border border-rose-200 hover:bg-rose-50' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
            >
              {isRunning ? 'PAUSE' : 'START'}
            </button>
            <button 
              onClick={() => switchMode(mode)} 
              className="px-6 py-4 rounded-full text-gray-600 bg-gray-100 hover:bg-gray-200 font-bold border border-gray-200 transition-colors"
            >
              ⟳
            </button>
          </div>
        </div>
      </div>

      {/* Task Linker */}
      <div className="w-full max-w-lg">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">What are you working on?</h3>
        {tasks.length === 0 ? (
           <div className="text-sm text-gray-500 p-4 bg-gray-50 rounded-lg border border-gray-200 italic">No pending tasks found. Head to the dashboard to plan your studies.</div>
        ) : (
          <select 
            value={selectedTaskId} 
            onChange={(e) => setSelectedTaskId(e.target.value)}
            className="w-full p-3 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
          >
            <option value="" disabled hidden>Select an active task...</option>
            {tasks.map(task => (
              <option key={task._id} value={task._id}>{task.title} ({task.subject})</option>
            ))}
          </select>
        )}
        
        {activeTask && (
          <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest block mb-1">Current Focus</span>
              <div className="font-semibold text-indigo-900">{activeTask.title}</div>
            </div>
            <div className="text-sm text-indigo-700 bg-white px-3 py-1 rounded-md shadow-sm border border-indigo-100">
               {activeTask.duration} min target
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default Focus;