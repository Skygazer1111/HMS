import { useState, useMemo } from 'react';
import {
  usePatientsQuery,
  useDoctorsQuery,
  useDepartmentsQuery,
  useCreatePatientMutation,
  useDeleteAllPatientsMutation,
} from '../hooks/queries';

export default function PatientsPage() {
  const [search, setSearch] = useState('');
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    gender: '',
    disease: '',
    contact: '',
    admitted: false,
    doctor: '',
    department: '',
  });
  const [selectedPatient, setSelectedPatient] = useState(null);

  const patientsQuery = usePatientsQuery(search);
  const doctorsQuery = useDoctorsQuery();
  const departmentsQuery = useDepartmentsQuery();
  const createPatient = useCreatePatientMutation();
  const deleteAllPatients = useDeleteAllPatientsMutation();

  const isLoading =
    patientsQuery.isLoading || doctorsQuery.isLoading || departmentsQuery.isLoading || createPatient.isPending;
  const isError = patientsQuery.isError || doctorsQuery.isError || departmentsQuery.isError;
  const error = patientsQuery.error || doctorsQuery.error || departmentsQuery.error;
  const patients = patientsQuery.data || [];
  const mutationError = createPatient.error?.message || deleteAllPatients.error?.message;

  const formValid = useMemo(() => {
    const { name, age, gender, disease, contact, doctor, department } = newPatient;
    return name && age && gender && disease && contact && doctor && department;
  }, [newPatient]);

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setNewPatient((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formValid || createPatient.isPending) return;
    createPatient.mutate(
      {
        ...newPatient,
        age: Number(newPatient.age),
      },
      {
        onSuccess: () => {
          setNewPatient({
            name: '',
            age: '',
            gender: '',
            disease: '',
            contact: '',
            admitted: false,
            doctor: '',
            department: '',
          });
        },
      }
    );
  };

  const handleDeleteAll = () => {
    if (deleteAllPatients.isPending) return;
    deleteAllPatients.mutate();
  };

  return (
    <div className="card">
      <h2 className="section-title">Patients</h2>
      <div className="form-grid">
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input name="name" placeholder="Name" value={newPatient.name} onChange={handleInput} required />
            <input
              name="age"
              placeholder="Age"
              type="number"
              min="0"
              value={newPatient.age}
              onChange={handleInput}
              required
            />
          </div>
          <div className="form-row">
            <input name="gender" placeholder="Gender" value={newPatient.gender} onChange={handleInput} required />
            <input
              name="contact"
              placeholder="Contact"
              value={newPatient.contact}
              onChange={handleInput}
              required
            />
          </div>
          <div className="form-row">
            <input name="disease" placeholder="Disease" value={newPatient.disease} onChange={handleInput} required />
            <label className="checkbox">
              <input
                type="checkbox"
                name="admitted"
                checked={newPatient.admitted}
                onChange={handleInput}
              />
              Admitted
            </label>
          </div>
          <div className="form-row">
            <select name="doctor" value={newPatient.doctor} onChange={handleInput} required>
              <option value="">Select doctor</option>
              {doctorsQuery.data?.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} — {d.specialization}
                </option>
              ))}
            </select>
            <select name="department" value={newPatient.department} onChange={handleInput} required>
              <option value="">Select department</option>
              {departmentsQuery.data?.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-actions">
            <button type="submit" disabled={!formValid || createPatient.isPending}>
              {createPatient.isPending ? 'Saving...' : 'Add Patient'}
            </button>
            <button
              type="button"
              className="secondary"
              onClick={handleDeleteAll}
              disabled={deleteAllPatients.isPending}
            >
              {deleteAllPatients.isPending ? 'Deleting...' : 'Delete All'}
            </button>
          </div>
          {mutationError && <p className="muted small">{mutationError}</p>}
        </form>
        <div className="form search">
          <input
            placeholder="Search by name or disease"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <p className="muted small">Server-side search via ?q= filter.</p>
        </div>
      </div>

      {isLoading && <p className="muted">Loading patients...</p>}
      {isError && <p className="muted">{error.message}</p>}
      {!isLoading && !isError && (
        <div className="table">
          <div className="table-head">
            <span>Name</span>
            <span>Disease</span>
            <span>Doctor</span>
            <span>Department</span>
            <span>Status</span>
          </div>
          {isLoading
            ? Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="table-row skeleton">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              ))
            : patients.map((p) => (
                <div key={p.id} className="table-row" onClick={() => setSelectedPatient(p)}>
                  <span>{p.name}</span>
                  <span>{p.disease}</span>
                  <span>{p.doctor?.name}</span>
                  <span>{p.department?.name}</span>
                  <span>
                    <span className={`badge ${p.admitted ? 'badge-red' : 'badge-green'}`}>
                      {p.admitted ? 'Admitted' : 'Outpatient'}
                    </span>
                  </span>
                </div>
              ))}
          {!isLoading && patients.length === 0 && <p className="muted">No patients found.</p>}
        </div>
      )}

      {selectedPatient && (
        <div className="drawer" onClick={() => setSelectedPatient(null)}>
          <div className="drawer-card" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3>{selectedPatient.name}</h3>
              <button className="icon-button" onClick={() => setSelectedPatient(null)} aria-label="Close">
                ×
              </button>
            </div>
            <div className="drawer-body">
              <p><strong>Disease:</strong> {selectedPatient.disease}</p>
              <p><strong>Doctor:</strong> {selectedPatient.doctor?.name}</p>
              <p><strong>Department:</strong> {selectedPatient.department?.name}</p>
              <p><strong>Admitted:</strong> {selectedPatient.admitted ? 'Yes' : 'No'}</p>
              <p><strong>Contact:</strong> {selectedPatient.contact}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
