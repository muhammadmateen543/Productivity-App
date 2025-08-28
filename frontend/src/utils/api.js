import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

// Overview
export const getOverview = () => API.get('/overview');
export const createOverview = (body) => API.post('/overview', body);
export const updateOverview = (id, body) => API.put(`/overview/${id}`, body);
export const deleteOverview = (id) => API.delete(`/overview/${id}`);

// Tasks
export const getTasks = () => API.get('/tasks');
export const getTask = (id) => API.get(`/tasks/${id}`);
export const createTask = (body) => API.post('/tasks', body);
export const updateTask = (id, body) => API.put(`/tasks/${id}`, body);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

// Reminders
export const getReminders = () => API.get('/reminders');
export const getReminder = (id) => API.get(`/reminders/${id}`);
export const createReminder = (body) => API.post('/reminders', body);
export const updateReminder = (id, body) => API.put(`/reminders/${id}`, body);
export const deleteReminder = (id) => API.delete(`/reminders/${id}`);

// Events
export const getEvents = () => API.get('/events');
export const getEvent = (id) => API.get(`/events/${id}`);
export const createEvent = (body) => API.post('/events', body);
export const updateEvent = (id, body) => API.put(`/events/${id}`, body);
export const deleteEvent = (id) => API.delete(`/events/${id}`);

export default API;
