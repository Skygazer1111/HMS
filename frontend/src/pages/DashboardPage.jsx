import {
  usePatientsQuery,
  useDoctorsQuery,
  useAppointmentsQuery,
} from '../hooks/queries';

export default function DashboardPage() {
  const patientsQuery = usePatientsQuery();
  const doctorsQuery = useDoctorsQuery();
  const appointmentsQuery = useAppointmentsQuery();

  const loading = patientsQuery.isLoading || doctorsQuery.isLoading || appointmentsQuery.isLoading;
  const error = patientsQuery.error?.message || doctorsQuery.error?.message || appointmentsQuery.error?.message || '';

  return (
    <div className="card">
      <h2 className="section-title">Dashboard</h2>
      {loading && <p className="muted">Loading stats...</p>}
      {error && <p className="muted">{error}</p>}
      {!loading && !error && (
        <div className="stats-grid">
          <div className="stat">
            <p className="muted">Patients</p>
            <strong>{patientsQuery.data?.length || 0}</strong>
          </div>
          <div className="stat">
            <p className="muted">Doctors</p>
            <strong>{doctorsQuery.data?.length || 0}</strong>
          </div>
          <div className="stat">
            <p className="muted">Appointments</p>
            <strong>{appointmentsQuery.data?.length || 0}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
