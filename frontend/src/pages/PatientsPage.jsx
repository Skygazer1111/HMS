import { useEffect, useState } from 'react';
import { fetchJson } from '../api';

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchJson('/patients')
      .then((data) => setPatients(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="card">
      <h2 className="section-title">Patients</h2>
      {loading && <p className="muted">Loading patients...</p>}
      {error && <p className="muted">{error}</p>}
      {!loading && !error && (
        <div className="table">
          <div className="table-head">
            <span>Name</span>
            <span>Disease</span>
            <span>Doctor</span>
            <span>Department</span>
            <span>Status</span>
          </div>
          {patients.map((p) => (
            <div key={p.id} className="table-row">
              <span>{p.name}</span>
              <span>{p.disease}</span>
              <span>{p.doctor?.name}</span>
              <span>{p.department?.name}</span>
              <span>{p.admitted ? 'Admitted' : 'Outpatient'}</span>
            </div>
          ))}
          {patients.length === 0 && <p className="muted">No patients found.</p>}
        </div>
      )}
    </div>
  );
}
