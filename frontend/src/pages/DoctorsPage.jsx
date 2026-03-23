import { useState } from 'react';
import { useDoctorsQuery, useDepartmentsQuery, useCreateDoctorMutation } from '../hooks/queries';

export default function DoctorsPage() {
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialization: '',
    experience: '',
    department: '',
    available: true,
  });

  const doctorsQuery = useDoctorsQuery();
  const departmentsQuery = useDepartmentsQuery();
  const createDoctor = useCreateDoctorMutation();

  const isLoading = doctorsQuery.isLoading || departmentsQuery.isLoading || createDoctor.isPending;
  const isError = doctorsQuery.isError || departmentsQuery.isError;
  const error = doctorsQuery.error || departmentsQuery.error;
  const doctors = doctorsQuery.data || [];
  const mutationError = createDoctor.error?.message;

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setNewDoctor((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (createDoctor.isPending) return;
    createDoctor.mutate(
      {
        ...newDoctor,
        experience: Number(newDoctor.experience),
      },
      {
        onSuccess: () =>
          setNewDoctor({ name: '', specialization: '', experience: '', department: '', available: true }),
      }
    );
  };

  return (
    <div className="card">
      <h2 className="section-title">Doctors</h2>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input name="name" placeholder="Name" value={newDoctor.name} onChange={handleInput} required />
          <input
            name="specialization"
            placeholder="Specialization"
            value={newDoctor.specialization}
            onChange={handleInput}
            required
          />
        </div>
        <div className="form-row">
          <input
            name="experience"
            placeholder="Experience (years)"
            type="number"
            min="0"
            value={newDoctor.experience}
            onChange={handleInput}
            required
          />
          <select name="department" value={newDoctor.department} onChange={handleInput} required>
            <option value="">Select department</option>
            {departmentsQuery.data?.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <label className="checkbox">
          <input type="checkbox" name="available" checked={newDoctor.available} onChange={handleInput} />
          Available
        </label>
        <div className="form-actions">
          <button type="submit" disabled={createDoctor.isPending}>
            {createDoctor.isPending ? 'Saving...' : 'Add Doctor'}
          </button>
        </div>
        {mutationError && <p className="muted small">{mutationError}</p>}
      </form>

      {isLoading && <p className="muted">Loading doctors...</p>}
      {isError && <p className="muted">{error.message}</p>}
      {!isLoading && !isError && (
        <div className="table">
          <div className="table-head">
            <span>Name</span>
            <span>Specialization</span>
            <span>Experience</span>
            <span>Department</span>
            <span>Availability</span>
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
            : doctors.map((d) => (
                <div key={d.id} className="table-row">
                  <span>{d.name}</span>
                  <span>{d.specialization}</span>
                  <span>{d.experience} yrs</span>
                  <span>{d.department?.name}</span>
                  <span>
                    <span className={`badge ${d.available ? 'badge-green' : 'badge-red'}`}>
                      {d.available ? 'Available' : 'Unavailable'}
                    </span>
                  </span>
                </div>
              ))}
          {!isLoading && doctors.length === 0 && <p className="muted">No doctors found.</p>}
        </div>
      )}
    </div>
  );
}
