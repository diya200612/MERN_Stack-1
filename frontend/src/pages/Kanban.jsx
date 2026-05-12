import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

const Kanban = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTicketId, setEditingTicketId] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', status: 'Todo' });
  const { user } = useAuth();

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const response = await api.get('/tickets');
      setTickets(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching tickets:', err);
      setError('Could not fetch tickets. Please try again.');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openCreateModal = () => {
    setFormData({ title: '', description: '', status: 'Todo' });
    setEditingTicketId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (ticket) => {
    setFormData({ title: ticket.title, description: ticket.description, status: ticket.status });
    setEditingTicketId(ticket._id);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return;

    try {
      if (editingTicketId) {
        const response = await api.put(`/tickets/${editingTicketId}`, formData);
        setTickets(tickets.map((t) => (t._id === editingTicketId ? response.data : t)));
      } else {
        const response = await api.post('/tickets', formData);
        setTickets([response.data, ...tickets]);
      }
      setFormData({ title: '', description: '', status: 'Todo' });
      setEditingTicketId(null);
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error saving ticket:', err);
      setError('Could not save ticket.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this ticket?')) return;
    try {
      await api.delete(`/tickets/${id}`);
      setTickets(tickets.filter((ticket) => ticket._id !== id));
    } catch (err) {
      console.error('Error deleting ticket:', err);
    }
  };

  const handleDragStart = (e, ticketId) => {
    e.dataTransfer.setData('text/plain', ticketId);
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const handleDrop = async (e, newStatus) => {
    e.preventDefault();
    const ticketId = e.dataTransfer.getData('text/plain');
    if (!ticketId) return;

    const ticketToUpdate = tickets.find((t) => t._id === ticketId);
    if (!ticketToUpdate || ticketToUpdate.status === newStatus) return;

    // Optimistic UI update
    const previousTickets = [...tickets];
    setTickets(tickets.map((t) => (t._id === ticketId ? { ...t, status: newStatus } : t)));

    try {
      await api.put(`/tickets/${ticketId}`, { status: newStatus });
    } catch (err) {
      console.error('Error updating ticket status:', err);
      // Revert on failure
      setTickets(previousTickets);
      setError('Failed to move ticket.');
    }
  };

  const getTicketsByStatus = (status) => tickets.filter((t) => t.status === status);

  const Column = ({ title, status, children }) => (
    <div
      className="flex flex-col bg-gray-100 rounded-lg p-4 min-h-[500px]"
      onDragOver={handleDragOver}
      onDrop={(e) => handleDrop(e, status)}
    >
      <h2 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">{title}</h2>
      <div className="flex-1 space-y-3">
        {children}
      </div>
    </div>
  );

  const TicketCard = ({ ticket }) => (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, ticket._id)}
      className="bg-white p-4 rounded shadow cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow relative group"
    >
      <h3 className="font-semibold text-gray-800">{ticket.title}</h3>
      {ticket.description && <p className="text-sm text-gray-600 mt-2">{ticket.description}</p>}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
        <button
          onClick={() => openEditModal(ticket)}
          className="text-blue-500 hover:text-blue-700 focus:outline-none"
          aria-label="Edit ticket"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </button>
        <button
          onClick={() => handleDelete(ticket._id)}
          className="text-red-500 hover:text-red-700 focus:outline-none"
          aria-label="Delete ticket"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );


  if (loading) return <Spinner />;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Kanban Board</h1>
          <p className="text-gray-600 mt-1">Manage your project tasks</p>
        </div>
        <button
          onClick={openCreateModal}
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
        >
          + New Ticket
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6">
          {error}
        </div>
      )}

      {/* Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Column title="To Do" status="Todo">
          {getTicketsByStatus('Todo').map(t => <TicketCard key={t._id} ticket={t} />)}
        </Column>
        <Column title="In Progress" status="InProgress">
           {getTicketsByStatus('InProgress').map(t => <TicketCard key={t._id} ticket={t} />)}
        </Column>
        <Column title="Done" status="Done">
           {getTicketsByStatus('Done').map(t => <TicketCard key={t._id} ticket={t} />)}
        </Column>
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">{editingTicketId ? 'Edit Ticket' : 'Create New Ticket'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
                ></textarea>
              </div>
              <div className="mb-4">
                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300 bg-white"
                >
                  <option value="Todo">To Do</option>
                  <option value="InProgress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => { setIsModalOpen(false); setEditingTicketId(null); }}
                  className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  {editingTicketId ? 'Save Changes' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Kanban;