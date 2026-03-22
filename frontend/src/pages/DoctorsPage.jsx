import { useEffect, useState } from 'react';
import { fetchJson } from '../api';

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchJson('/doctors')
      .then((data) => setDoctors(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="card">
      <h2 className="section-title">Doctors</h2>
      {loading && <p className="muted">Loading doctors...</p>}
      {error && <p className="muted">{error}</p>}
      {!loading && !error && (
        <div className="table">
          <div className="table-head">
            <span>Name</span>
            <span>Specialization</span>
            <span>Experience</span>
            <span>Department</span>
            <span>Availability</span>
          </div>
          {doctors.map((d) => (
            <div key={d.id} className="table-row">
              <span>{d.name}</span>
              <span>{d.specialization}</span>
              <span>{d.experience} yrs</span>
              <span>{d.department?.name}</span>
              <span>{d.available ? 'Available' : 'Unavailable'}</span>
            </div>
          ))}
          {doctors.length === 0 && <p className="muted">No doctors found.</p>}
        </div>
      )}
    </div>
  );
}
