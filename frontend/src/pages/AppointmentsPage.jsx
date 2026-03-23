import { useState } from 'react';
import {
  useAppointmentsQuery,
  usePatientsQuery,
  useDoctorsQuery,
  useCreateAppointmentMutation,
} from '../hooks/queries';

export default function AppointmentsPage() {
  const [newAppointment, setNewAppointment] = useState({
    patient: '',
    doctor: '',
    date: '',
    time: '',
    status: 'scheduled',
  });

  const appointmentsQuery = useAppointmentsQuery();
  const patientsQuery = usePatientsQuery();
  const doctorsQuery = useDoctorsQuery();
  const createAppointment = useCreateAppointmentMutation();

  const isLoading =
    appointmentsQuery.isLoading || patientsQuery.isLoading || doctorsQuery.isLoading || createAppointment.isPending;
  const isError = appointmentsQuery.isError || patientsQuery.isError || doctorsQuery.isError;
  const error = appointmentsQuery.error || patientsQuery.error || doctorsQuery.error;
  const appointments = appointmentsQuery.data || [];
  const mutationError = createAppointment.error?.message;

  const handleInput = (e) => {
    const { name, value } = e.target;
    setNewAppointment((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (createAppointment.isPending) return;
    createAppointment.mutate(newAppointment, {
      onSuccess: () => setNewAppointment({ patient: '', doctor: '', date: '', time: '', status: 'scheduled' }),
    });
  };

  return (
    <div className="card">
      <h2 className="section-title">Appointments</h2>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <select name="patient" value={newAppointment.patient} onChange={handleInput} required>
            <option value="">Select patient</option>
            {patientsQuery.data?.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <select name="doctor" value={newAppointment.doctor} onChange={handleInput} required>
            <option value="">Select doctor</option>
            {doctorsQuery.data?.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <input type="date" name="date" value={newAppointment.date} onChange={handleInput} required />
          <input type="text" name="time" placeholder="10:00 AM" value={newAppointment.time} onChange={handleInput} required />
          <select name="status" value={newAppointment.status} onChange={handleInput}>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" disabled={createAppointment.isPending}>
            {createAppointment.isPending ? 'Saving...' : 'Add Appointment'}
          </button>
        </div>
        {mutationError && <p className="muted small">{mutationError}</p>}
      </form>

      {isLoading && <p className="muted">Loading appointments...</p>}
      {isError && <p className="muted">{error.message}</p>}
      {!isLoading && !isError && (
        <div className="table">
          <div className="table-head">
            <span>Patient</span>
            <span>Doctor</span>
            <span>Date</span>
            <span>Time</span>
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
            : appointments.map((a) => (
                <div key={a.id} className="table-row">
                  <span>{a.patient?.name}</span>
                  <span>{a.doctor?.name}</span>
                  <span>{new Date(a.date).toLocaleDateString()}</span>
                  <span>{a.time}</span>
                  <span>
                    <span
                      className={`badge ${
                        a.status === 'completed'
                          ? 'badge-green'
                          : a.status === 'cancelled'
                          ? 'badge-red'
                          : 'badge-blue'
                      }`}
                    >
                      {a.status}
                    </span>
                  </span>
                </div>
              ))}
          {!isLoading && appointments.length === 0 && <p className="muted">No appointments found.</p>}
        </div>
      )}
    </div>
  );
}
