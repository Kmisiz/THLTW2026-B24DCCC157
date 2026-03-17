import { Employee, Service } from '../QuanLyNhanVienVaDichVu/types';

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Rating {
  id: string;
  appointmentId: string;
  employeeId: string;
  rating: number; // 1-5
  comment: string;
  reply?: string;
  createdAt: string;
}

export interface Appointment {
	id: string;
	date: string;
	time: string;
	endTime: string;
	employeeId: string;
	employeeName: string;
	serviceId: string;
	serviceName: string;
	serviceDuration: number;
	servicePrice: number;
	customerName: string;
	customerPhone: string;
	status: AppointmentStatus;
}

export interface AppointmentFormState {
	date: string;
	time: string;
	employeeId: string;
	serviceId: string;
	customerName: string;
	customerPhone: string;
}

export const getEmployeesFromStorage = (): Employee[] => {
	const saved = localStorage.getItem('employees_data');
	if (saved) {
		const parsed = JSON.parse(saved);
		if (Array.isArray(parsed) && parsed.length > 0) {
			return parsed;
		}
	}
	return [];
};

export const getServicesFromStorage = (): Service[] => {
	const saved = localStorage.getItem('services_data');
	if (saved) {
		const parsed = JSON.parse(saved);
		if (Array.isArray(parsed) && parsed.length > 0) {
			return parsed;
		}
	}
	return [];
};

export const getAppointmentsFromStorage = (): Appointment[] => {
	const saved = localStorage.getItem('appointments_data');
	if (saved) {
		const parsed = JSON.parse(saved);
		if (Array.isArray(parsed)) {
			return parsed;
		}
	}
	return [];
};

export const saveAppointmentsToStorage = (appointments: Appointment[]) => {
	localStorage.setItem('appointments_data', JSON.stringify(appointments));
};

export const generateId = (): string => Math.random().toString(36).substr(2, 9);

export const calculateEndTime = (startTime: string, durationMinutes: number): string => {
	const [hours, minutes] = startTime.split(':').map(Number);
	const totalMinutes = hours * 60 + minutes + durationMinutes;
	const endHours = Math.floor(totalMinutes / 60) % 24;
	const endMinutes = totalMinutes % 60;
	return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
};

export const getRatingsFromStorage = (): Rating[] => {
  const saved = localStorage.getItem('ratings_data');
  if (saved) {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  }
  return [];
};

export const saveRatingsToStorage = (ratings: Rating[]) => {
  localStorage.setItem('ratings_data', JSON.stringify(ratings));
};

export const calculateAvgRating = (employeeId: string): number => {
  const ratings = getRatingsFromStorage();
  const employeeRatings = ratings.filter(r => r.employeeId === employeeId);
  if (employeeRatings.length === 0) return 0;
  return parseFloat((employeeRatings.reduce((sum, r) => sum + r.rating, 0) / employeeRatings.length).toFixed(1));
};
