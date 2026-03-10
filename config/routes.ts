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
