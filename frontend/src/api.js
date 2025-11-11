export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function fetchFramework(name) {
  const res = await fetch(${API_URL}/framework/);
  return res.json();
}

export async function registerUser(email, password) {
  const res = await fetch(${API_URL}/register, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email, password})
  });
  return res.json();
}

export async function loginUser(email, password) {
  const res = await fetch(${API_URL}/login, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email, password})
  });
  return res.json();
}
