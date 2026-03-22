import { useEffect, useState } from 'react';
import { fetchJson } from '../api';

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchJson('/appointments')
      .then((data) => setAppointments(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="card">
      <h2 className="section-title">Appointments</h2>
      {loading && <p className="muted">Loading appointments...</p>}
      {error && <p className="muted">{error}</p>}
      {!loading && !error && (
        <div className="table">
          <div className="table-head">
            <span>Patient</span>
            <span>Doctor</span>
            <span>Date</span>
            <span>Time</span>
            <span>Status</span>
          </div>
          {appointments.map((a) => (
            <div key={a.id} className="table-row">
              <span>{a.patient?.name}</span>
              <span>{a.doctor?.name}</span>
              <span>{new Date(a.date).toLocaleDateString()}</span>
              <span>{a.time}</span>
              <span>{a.status}</span>
            </div>
          ))}
          {appointments.length === 0 && <p className="muted">No appointments found.</p>}
        </div>
      )}
    </div>
  );
}
