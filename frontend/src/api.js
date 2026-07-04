// api.js - Small helper to talk to the backend API
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Sends the contact form data to the backend
export async function submitContactForm(formData) {
  const response = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to send message');
  }

  return data;
}
