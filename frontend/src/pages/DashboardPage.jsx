import { useEffect, useState } from 'react';
import { fetchJson } from '../api';

export default function DashboardPage() {
  const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([fetchJson('/patients'), fetchJson('/doctors'), fetchJson('/appointments')])
      .then(([patients, doctors, appointments]) => {
        setStats({
          patients: patients.length,
          doctors: doctors.length,
          appointments: appointments.length,
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="card">
      <h2 className="section-title">Dashboard</h2>
      {loading && <p className="muted">Loading stats...</p>}
      {error && <p className="muted">{error}</p>}
      {!loading && !error && (
        <div className="stats-grid">
          <div className="stat">
            <p className="muted">Patients</p>
            <strong>{stats.patients}</strong>
          </div>
          <div className="stat">
            <p className="muted">Doctors</p>
            <strong>{stats.doctors}</strong>
          </div>
          <div className="stat">
            <p className="muted">Appointments</p>
            <strong>{stats.appointments}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
