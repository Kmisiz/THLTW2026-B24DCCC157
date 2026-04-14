import { KhoaHoc } from './types';

export const LIST_TEACHERS = [
  { id: '1', name: 'Nguyễn Văn A' },
  { id: '2', name: 'Trần Thị B' },
  { id: '3', name: 'Lê Văn C' },
  { id: '4', name: 'Phạm Thị D' },
];

export const DEFAULT_COURSES: KhoaHoc[] = [
  {
    id: '1',
    courseName: 'Lập trình React cơ bản',
    teacher: 'Nguyễn Văn A',
    studentNumber: 25,
    state: 'Đang mở',
    description: '<h3>Giới thiệu khóa học</h3><p>Khóa học này cung cấp kiến thức nền tảng về <b>ReactJS</b>, bao gồm Hooks, State, và Props.</p><ul><li>Tìm hiểu về JSX</li><li>Sử dụng Functional Components</li><li>Quản lý state với useState và useEffect</li></ul>',
  },
  {
    id: '2',
    courseName: 'Thiết kế giao diện với Ant Design',
    teacher: 'Trần Thị B',
    studentNumber: 0,
    state: 'Tạm dừng',
    description: '<h3>Mô tả chi tiết</h3><p>Học cách sử dụng thư viện UI hàng đầu hiện nay để xây dựng dashboard chuyên nghiệp.</p><p><i>Yêu cầu: Đã biết HTML/CSS cơ bản.</i></p>',
  },
  {
    id: '3',
    courseName: 'Lập trình Node.js nâng cao',
    teacher: 'Lê Văn C',
    studentNumber: 15,
    state: 'Đang mở',
    description: '<h3>Nội dung khóa học</h3><ul><li>Xây dựng RESTful API</li><li>Làm việc với MongoDB</li><li>Xác thực người dùng với JWT</li></ul>',
  },
  {
    id: '4',
    courseName: 'Fullstack Web Development 2024',
    teacher: 'Phạm Thị D',
    studentNumber: 40,
    state: 'Đang mở',
    description: '<h3>Khóa học tổng hợp</h3><p>Từ Frontend đến Backend, giúp bạn trở thành lập trình viên Fullstack thực thụ.</p><blockquote>Học đi đôi với hành thông qua các dự án thực tế.</blockquote>',
  },
  {
    id: '5',
    courseName: 'Cấu trúc dữ liệu và Giải thuật',
    teacher: 'Nguyễn Văn A',
    studentNumber: 10,
    state: 'Đã kết thúc',
    description: '<h3>Mục tiêu khóa học</h3><p>Nắm vững các thuật toán tìm kiếm, sắp xếp và các cấu trúc dữ liệu quan trọng như Tree, Graph, Hash Table.</p>',
  },
];
