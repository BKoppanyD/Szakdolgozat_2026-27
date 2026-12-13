const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || 'Hiba történt az adatok lekérése közben.');
    error.status = response.status;
    throw error;
  }
  return data;
}

// edzolista lekerdezese
export async function fetchTrainers() {
  const response = await fetch(`${API_BASE_URL}/trainers`);
  return handleResponse(response);
}