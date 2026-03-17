export interface WorkSchedule {
  dayOfWeek: number; // 0 = Chủ nhật, 1-6 = Thứ 2-7
  startTime: string; // Format: "HH:mm"
  endTime: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // Thời gian thực hiện tính theo phút
}

export interface Employee {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  maxCustomersPerDay: number; // Giới hạn khách/ngày
  workSchedule: WorkSchedule[]; // Lịch làm việc
  services: string[]; // Danh sách ID dịch vụ mà nhân viên có thể thực hiện
  isActive: boolean;
}

export const initialEmployees: Employee[] = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    phone: '0912345678',
    email: 'nguyenvana@email.com',
    address: '123 Đường ABC, Quận 1, TP.HCM',
    maxCustomersPerDay: 10,
    workSchedule: [
      { dayOfWeek: 1, startTime: '08:00', endTime: '17:00' },
      { dayOfWeek: 2, startTime: '08:00', endTime: '17:00' },
      { dayOfWeek: 3, startTime: '08:00', endTime: '17:00' },
      { dayOfWeek: 4, startTime: '08:00', endTime: '17:00' },
      { dayOfWeek: 5, startTime: '08:00', endTime: '17:00' },
    ],
    services: ['1', '2'],
    isActive: true,
  },
  {
    id: '2',
    name: 'Trần Thị B',
    phone: '0923456789',
    email: 'tranthib@email.com',
    address: '456 Đường XYZ, Quận 3, TP.HCM',
    maxCustomersPerDay: 8,
    workSchedule: [
      { dayOfWeek: 2, startTime: '09:00', endTime: '18:00' },
      { dayOfWeek: 3, startTime: '09:00', endTime: '18:00' },
      { dayOfWeek: 4, startTime: '09:00', endTime: '18:00' },
      { dayOfWeek: 5, startTime: '09:00', endTime: '18:00' },
      { dayOfWeek: 6, startTime: '09:00', endTime: '18:00' },
    ],
    services: ['1', '3'],
    isActive: true,
  },
];

export const initialServices: Service[] = [
  {
    id: '1',
    name: 'Cắt tóc',
    price: 100000,
    duration: 30,
  },
  {
    id: '2',
    name: 'Uốn tóc',
    price: 300000,
    duration: 90,
  },
  {
    id: '3',
    name: 'Nhuộm tóc',
    price: 250000,
    duration: 120,
  },
  {
    id: '4',
    name: 'Gội đầu',
    price: 50000,
    duration: 20,
  },
  {
    id: '5',
    name: 'Massage đầu',
    price: 80000,
    duration: 30,
  },
];