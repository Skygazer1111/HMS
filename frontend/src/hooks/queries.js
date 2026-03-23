import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api';

export const queryKeys = {
  patients: (q = '') => ['patients', q || 'all'],
  doctors: ['doctors'],
  departments: ['departments'],
  appointments: ['appointments'],
  bills: ['bills'],
};

export function usePatientsQuery(search = '') {
  return useQuery({ queryKey: queryKeys.patients(search), queryFn: () => api.getPatients(search) });
}

export function useDoctorsQuery() {
  return useQuery({ queryKey: queryKeys.doctors, queryFn: api.getDoctors });
}

export function useDepartmentsQuery() {
  return useQuery({ queryKey: queryKeys.departments, queryFn: api.getDepartments });
}

export function useAppointmentsQuery() {
  return useQuery({ queryKey: queryKeys.appointments, queryFn: api.getAppointments });
}

export function useBillsQuery() {
  return useQuery({ queryKey: queryKeys.bills, queryFn: api.getBills });
}

export function useCreatePatientMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.createPatient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patients'], exact: false });
    },
  });
}

export function useCreateDoctorMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.createDoctor,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['doctors'], exact: false }),
  });
}

export function useCreateAppointmentMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.createAppointment,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['appointments'], exact: false }),
  });
}

export function useCreateBillMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.createBill,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bills'], exact: false }),
  });
}

export function useDeleteAllPatientsMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.deleteAllPatients,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['patients'], exact: false }),
  });
}
