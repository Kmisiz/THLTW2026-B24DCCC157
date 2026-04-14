export interface KhoaHoc {
  id: string;
  courseName: string;
  teacher: string;
  studentNumber: number;
  state: 'Đang mở' | 'Đã kết thúc' | 'Tạm dừng';
  description: string;
}
