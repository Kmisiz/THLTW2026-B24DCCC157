export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        path: '/user/login',
        layout: false,
        name: 'login',
        component: './user/Login',
      },
      {
        path: '/user',
        redirect: '/user/login',
      },
    ],
  },

  ///////////////////////////////////
  // DEFAULT MENU
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: './TrangChu',
    icon: 'HomeOutlined',
  },
  {
    path: '/gioi-thieu',
    name: 'About',
    component: './TienIch/GioiThieu',
    hideInMenu: true,
  },
  {
    path: '/random-user',
    name: 'RandomUser',
    component: './RandomUser',
    icon: 'ArrowsAltOutlined',
  },
  {
    path: '/todo-list',
    name: 'TodoList',
    icon: 'OrderedListOutlined',
    component: './TodoList',
  },
  {
    path: '/bai-1',
    name: 'Bài Tập 1',
    icon: 'BookOutlined',
    component: './Bai1',
  },
  {
    path: '/bai-2',
    name: 'Bài Tập 2',
    icon: 'BookOutlined',
    component: './Bai2',
  },
  {
    path: '/th01',
    name: 'Bài thực hành 01',
    icon: 'BookOutlined',
    routes: [
      {
        path: '/th01/bai1',
        name: 'Trò chơi đoán số',
        component: './TH01/TroChoiDoanSo',
      },
      {
        path: '/th01/bai2',
        name: 'Quản lý học tập',
        component: './TH01/QuanLyHocTap',
      },
    ],
  },
  {
    path: '/th02',
    name: 'Bài thực hành 02',
    icon: 'BookOutlined',
    routes: [
      {
        path: '/th02/bai1',
        name: 'Oản tù tì',
        component: './TH02/OanTuTi',
      },
      {
        path: '/th02/bai2',
        name: 'Quản lí ngân hàng câu hỏi tự luận',
        component: './TH02/QuanLyNganHangCauHoiTuLuan',
      },
    ],
  },
  {
    path: '/th03',
    name: 'Bài thực hành 03',
    icon: 'BookOutlined',
    routes: [
      {
        path: '/th03/quan-ly-nhan-vien-dich-vu',
        name: 'Quản lý nhân viên & dịch vụ',
        component: './TH03/QuanLyNhanVienVaDichVu',
      },
      {
        path: '/th03/quan-ly-lich-hen',
        name: 'Quản lý lịch hẹn',
        component: './TH03/QuanLyLichHen',
      },
      {
        path: '/th03/danh-gia-dich-vu-nhan-vien',
        name: 'Đánh giá dịch vụ & nhân viên',
        component: './TH03/DanhGiaDichVuNhanVien',
      },
      {
        path: '/th03/thong-ke-bao-cao',
        name: 'Thống kê & báo cáo',
        component: './TH03/ThongKeBaoCao',
      },
    ],
  },
  {
    path: '/th04',
    name: 'Bài thực hành 04',
    icon: 'BookOutlined',
    routes: [
      {
        path: '/th04/quan-ly-so-van-bang',
        name: 'Quản lý sổ văn bằng',
        component: './TH04/QuanLySoVanBang',
      },
      {
        path: '/th04/quyet-dinh-tot-nghiep',
        name: 'Quyết định tốt nghiệp',
        component: './TH04/QuyetDinhTotNghiep',
      },
      {
        path: '/th04/cau-hinh-thuoc-tinh-bieu-mau',
        name: 'Cấu hình thuộc tính biểu mẫu',
        component: './TH04/CauHinhThuocTinhBieuMau',
      },
      {
        path: '/th04/thong-tin-van-bang',
        name: 'Thông tin văn bằng',
        component: './TH04/ThongTinVanBang',
      },
      {
        path: '/th04/tra-cuu-van-bang',
        name: 'Tra cứu văn bằng',
        component: './TH04/TraCuuVanBang',
      },
    ],
  },
  {
    path: '/th05',
    name: 'Bài thực hành 05',
    icon: 'BookOutlined',
    routes: [
      {
        path: '/th05/danh-sach-cau-lac-bo',
        name: 'Danh sách câu lạc bộ',
        component: './TH05/DanhSachCauLacBo',
      },
      {
        path: '/th05/quan-ly-don-dang-ky-thanh-vien/:clubName?',
        name: 'Quản lý đơn đăng ký thành viên',
        component: './TH05/QuanLyDonDangKyThanhVien',
      },
      {
        path: '/th05/quan-ly-thanh-vien-cau-lac-bo/:clubName?',
        name: 'Quản lý thành viên câu lạc bộ',
        component: './TH05/QuanLyThanhVienCauLacBo',
      },
      {
        path: '/th05/bao-cao-va-thong-ke',
        name: 'Báo cáo và thống kê',
        component: './TH05/BaoCaoVaThongKe',
      },
    ],
  },
  {
    path: '/th06',
    name: 'Bài thực hành 06',
    icon: 'BookOutlined',
    component: './TH06/index.tsx',
    routes: [
      {
        path: '/th06/trang-chu',
        name: 'Trang chủ',
        component: './TH06/pages/TrangChu/index',
      },
      {
        path: '/th06/lich-trinh-du-lich',
        name: 'Lịch trình du lịch',
        component: './TH06/pages/LichTrinhDuLich/index',
      },
      {
        path: '/th06/quan-ly-ngan-sach',
        name: 'Quản lý ngân sách',
        component: './TH06/pages/QuanLyNganSach/index',
      },
      {
        path: '/th06/quan-ly-diem-den',
        name: 'Quản lý điểm đến',
        component: './TH06/pages/QuanTri/QuanLyDiemDen',
      },
      {
        path: '/th06/thong-ke',
        name: 'Thống kê',
        component: './TH06/pages/BaoCaoThongKe',
      },
      {
        path: '/th06/ca-nhan',
        name: 'Cá nhân',
        component: './TH06/pages/CaNhan',
      },
      {
        path: '/th06',
        redirect: '/th06/trang-chu',
      },
    ],
  },
  {
    path: '/ktgk',
    name: 'Quản lý khóa học online',
    icon: 'DatabaseOutlined',
    component: './KTGK/index',
  },
  {
    path: '/th07',
    name: 'Personal Blog',
    icon: 'BookOutlined',
    component: './TH07/index',
    routes: [
      {
        path: '/th07/trang-chu',
        name: 'Trang chủ',
        component: './TH07/pages/TrangChu/index',
      },
      {
        path: '/th07/bai-viet/:slug',
        name: 'Bài viết',
        hideInMenu: true,
        component: './TH07/pages/BaiViet/index',
      },
      {
        path: '/th07/gioi-thieu',
        name: 'Giới thiệu',
        component: './TH07/pages/GioiThieu/index',
      },
      {
        path: '/th07/quan-ly-bai-viet',
        name: 'Quản lý bài viết',
        component: './TH07/pages/QuanLyBaiViet/index',
      },
      {
        path: '/th07/quan-ly-the',
        name: 'Quản lý thẻ',
        component: './TH07/pages/QuanLyThe/index',
      },
      {
        path: '/th07',
        redirect: '/th07/trang-chu',
      },
    ],
  },
  {
    path: '/th08',
    name: 'Ứng dụng theo dõi sức khỏe',
    icon: 'BookOutlined',
    component: './TH08/index',
    routes: [
      {
        path: '/th08/trang-chu',
        name: 'Trang chủ',
        component: './TH08/pages/TrangChu/index',
      },
      {
        path: '/th08/nhat-ky-tap-luyen',
        name: 'Nhật ký tập luyện',
        hideInMenu: true,
        component: './TH08/pages/NhatKyTapLuyen/index',
      },
      {
        path: '/th08/nhat-ky-chi-so-suc-khoe',
        name: 'Nhật ký chỉ số sức khỏe',
        component: './TH08/pages/NhatKyChiSoSucKhoe/index',
      },
      {
        path: '/th08/quan-ly-muc-tieu',
        name: 'Quản lý mục tiêu',
        component: './TH08/pages/QuanLyMucTieu/index',
      },
      {
        path: '/th08/thu-vien-bai-tap',
        name: 'Thư viện bài tập',
        component: './TH08/pages/ThuVienBaiTap/index',
      },
      {
        path: '/th08',
        redirect: '/th08/trang-chu',
      },
    ],
  },
  {
    path: '/th09',
    name: 'Ứng dụng theo dõi công việc cá nhân',
    icon:'TableOutlined',
    component: './TH09/index',
    routes: [
      {
        path: '/th09/dashboard',
        name: 'Dashboard',
        component: './TH09/pages/Dashboard/index',
      },
      {
        path: '/th09/kanban-board',
        name: 'Kanban Board',
        component: './TH09/pages/KanbanBoard/index',
      },
      {
        path: '/th09/task-list',
        name: 'Task List',
        component: './TH09/pages/TaskList/index',
      },
      {
        path: '/th09',
        redirect: '/th09/dashboard',
      },
    ]
  },
  // DANH MUC HE THONG
  // {
  // 	name: 'DanhMuc',
  // 	path: '/danh-muc',
  // 	icon: 'copy',
  // 	routes: [
  // 		{
  // 			name: 'ChucVu',
  // 			path: 'chuc-vu',
  // 			component: './DanhMuc/ChucVu',
  // 		},
  // 	],
  // },

  {
    path: '/notification',
    routes: [
      {
        path: './subscribe',
        exact: true,
        component: './ThongBao/Subscribe',
      },
      {
        path: './check',
        exact: true,
        component: './ThongBao/Check',
      },
      {
        path: './',
        exact: true,
        component: './ThongBao/NotifOneSignal',
      },
    ],
    layout: false,
    hideInMenu: true,
  },
  {
    path: '/',
  },
  {
    path: '/403',
    component: './exception/403/403Page',
    layout: false,
  },
  {
    path: '/hold-on',
    component: './exception/DangCapNhat',
    layout: false,
  },
  {
    component: './exception/404',
  },
];
