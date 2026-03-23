const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

const api = {
  getPatients: (q = '') =>
    request(q ? `/patients?q=${encodeURIComponent(q)}` : '/patients'),
  createPatient: (data) => request('/patients', { method: 'POST', body: JSON.stringify(data) }),
  deleteAllPatients: () => request('/patients', { method: 'DELETE' }),

  getDoctors: () => request('/doctors'),
  createDoctor: (data) => request('/doctors', { method: 'POST', body: JSON.stringify(data) }),

  getDepartments: () => request('/departments'),
  createDepartment: (data) => request('/departments', { method: 'POST', body: JSON.stringify(data) }),

  getAppointments: () => request('/appointments'),
  createAppointment: (data) => request('/appointments', { method: 'POST', body: JSON.stringify(data) }),

  getBills: () => request('/bills'),
  createBill: (data) => request('/bills', { method: 'POST', body: JSON.stringify(data) }),
};

export { api, request };
