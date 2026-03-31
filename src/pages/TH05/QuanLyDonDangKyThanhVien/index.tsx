import { ArrowLeftOutlined, DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Input, message, Popconfirm, Space, Table, Tag } from 'antd';
import React, { useEffect, useState } from 'react';
import { history, useParams } from 'umi';
import RegistrationForm from './components/RegistrationForm';
import RejectionHistoryModal from './components/RejectionHistoryModal';
import RejectionModal from './components/RejectionModal';
import type { IMemberRegistration } from './types';

const STORAGE_KEY = 'th05_member_registrations';
const CLUB_STORAGE_KEY = 'th05_clubs';
const DEFAULT_CLUBS = ['Câu lạc bộ Tin học', 'Câu lạc bộ Tiếng Anh', 'Câu lạc bộ Thể thao', 'Câu lạc bộ Âm nhạc'];

const mockData: IMemberRegistration[] = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    phone: '0912345678',
    gender: 'Nam',
    address: '123 Đường ABC, Hà Nội',
    schoolId: 'SV001',
    club: 'Câu lạc bộ Tin học',
    reason: 'Muốn phát triển kỹ năng lập trình',
    status: 'Pending',
    notes: '',
    rejectionReasons: [],
    createdAt: '2025-04-01',
  },
  {
    id: '2',
    name: 'Trần Thị B',
    email: 'tranthib@example.com',
    phone: '0987654321',
    gender: 'Nữ',
    address: '456 Đường XYZ, Hà Nội',
    schoolId: 'SV002',
    club: 'Câu lạc bộ Tiếng Anh',
    reason: 'Muốn cải thiện tiếng Anh',
    status: 'Approved',
    notes: 'Được phê duyệt',
    rejectionReasons: [],
    createdAt: '2025-03-25',
  },
  {
    id: '3',
    name: 'Lê Văn C',
    email: 'levanc@example.com',
    phone: '0911111111',
    gender: 'Nam',
    address: '789 Đường DEF, TP HCM',
    schoolId: 'SV003',
    club: 'Câu lạc bộ Thể thao',
    reason: 'Tham gia hoạt động thể thao',
    status: 'Rejected',
    notes: 'Từ chối',
    rejectionReasons: [
      {
        id: '1',
        reason: 'Không đáp ứng tiêu chí',
        timestamp: '2025-04-02 17:00',
        admin: 'Admin',
      },
    ],
    createdAt: '2025-03-20',
  },
];

const QuanLyDonDangKyThanhVien: React.FC = () => {
  const { clubName } = useParams<{ clubName?: string }>();
  const [data, setData] = useState<IMemberRegistration[]>([]);
  const [clubs, setClubs] = useState<string[]>(DEFAULT_CLUBS);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [clubFilter, setClubFilter] = useState<string>(clubName || '');
  const [rejectionModalVisible, setRejectionModalVisible] = useState(false);
  const [rejectionHistoryModalVisible, setRejectionHistoryModalVisible] = useState(false);
  const [registrationFormVisible, setRegistrationFormVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<IMemberRegistration | undefined>();

  // Load data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch {
        setData(mockData);
      }
    } else {
      setData(mockData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
    }

    const savedClubs = localStorage.getItem(CLUB_STORAGE_KEY);
    if (savedClubs) {
      try {
        const parsedClubs = JSON.parse(savedClubs);
        const clubNames = parsedClubs.map((c: any) => c.name);
        setClubs(clubNames);
      } catch {
        setClubs(DEFAULT_CLUBS);
      }
    }
  }, []);

  useEffect(() => {
    if (clubName) {
      setClubFilter(clubName);
    }
  }, [clubName]);

  const saveToLocalStorage = (newData: IMemberRegistration[]) => {
    setData(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'green';
      case 'Pending':
        return 'orange';
      case 'Rejected':
        return 'red';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'Được duyệt';
      case 'Pending':
        return 'Chờ duyệt';
      case 'Rejected':
        return 'Từ chối';
      default:
        return status;
    }
  };

  const handleApprove = (record: IMemberRegistration) => {
    const updated = data.map((item) => (item.id === record.id ? { ...item, status: 'Approved' as const } : item));
    saveToLocalStorage(updated);
    message.success(`Đã phê duyệt đơn của ${record.name}`);
  };

  const handleReject = (record: IMemberRegistration) => {
    setSelectedRecord(record);
    setRejectionModalVisible(true);
  };

  const handleRejectionSubmit = (reason: string) => {
    if (!selectedRecord) return;

    const updated = data.map((item) => {
      if (item.id === selectedRecord.id) {
        const newRejectionReasons = [
          ...(item.rejectionReasons || []),
          {
            id: Date.now().toString(),
            reason,
            timestamp: new Date().toLocaleString('vi-VN'),
            admin: 'Admin',
          },
        ];
        return {
          ...item,
          status: 'Rejected' as const,
          rejectionReasons: newRejectionReasons,
        };
      }
      return item;
    });

    saveToLocalStorage(updated);
    setRejectionModalVisible(false);
    message.success(`Đã từ chối đơn của ${selectedRecord.name}`);
  };

  const handleFormSubmit = (values: IMemberRegistration) => {
    if (selectedRecord && selectedRecord.id) {
      // Edit
      const updated = data.map((item) => (item.id === selectedRecord.id ? { ...item, ...values } : item));
      saveToLocalStorage(updated);
      message.success('Đã cập nhật đơn đăng ký');
    } else {
      // Add
      const newRecord = {
        ...values,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
        status: 'Pending' as const,
        rejectionReasons: [],
      };
      const updated = [...data, newRecord];
      saveToLocalStorage(updated);
      message.success('Đã thêm đơn đăng ký mới');
    }
    setRegistrationFormVisible(false);
  };

  const handleViewRejectionHistory = (record: IMemberRegistration) => {
    setSelectedRecord(record);
    setRejectionHistoryModalVisible(true);
  };

  const handleEdit = (record: IMemberRegistration) => {
    setSelectedRecord(record);
    setRegistrationFormVisible(true);
  };

  const handleAdd = () => {
    setSelectedRecord(undefined);
    setRegistrationFormVisible(true);
  };

  const handleDelete = (id: string | undefined) => {
    if (!id) return;
    const updated = data.filter((item) => item.id !== id);
    saveToLocalStorage(updated);
    message.success('Đã xóa đơn đăng ký');
  };

  const filteredData = data.filter((item) => {
    const matchSearch =
      (item.name?.toLowerCase() || '').includes(searchText.toLowerCase()) ||
      (item.email?.toLowerCase() || '').includes(searchText.toLowerCase()) ||
      (item.phone || '').includes(searchText);
    const matchStatus = statusFilter ? item.status === statusFilter : true;
    const matchClub = clubFilter ? item.club === clubFilter : true;
    return matchSearch && matchStatus && matchClub;
  });

  const columns = [
    {
      title: 'Họ tên',
      dataIndex: 'name',
      key: 'name',
      width: 120,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      width: 150,
    },
    {
      title: 'SDT',
      dataIndex: 'phone',
      key: 'phone',
      width: 100,
    },
    {
      title: 'Giới tính',
      dataIndex: 'gender',
      key: 'gender',
      width: 80,
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: 'address',
      width: 150,
    },
    {
      title: 'Số trường',
      dataIndex: 'schoolId',
      key: 'schoolId',
      width: 100,
    },
    {
      title: 'Câu lạc bộ',
      dataIndex: 'club',
      key: 'club',
      width: 140,
    },
    {
      title: 'Lý do đăng ký',
      dataIndex: 'reason',
      key: 'reason',
      width: 180,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => <Tag color={getStatusColor(status)}>{getStatusLabel(status)}</Tag>,
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 250,
      fixed: 'right' as const,
      render: (_: any, record: IMemberRegistration) => (
        <Space>
          <Button
            type='primary'
            size='small'
            style={{ background: '#52c41a', borderColor: '#52c41a' }}
            onClick={() => handleApprove(record)}
            disabled={record.status !== 'Pending'}
          >
            Duyệt
          </Button>
          <Button danger size='small' onClick={() => handleReject(record)} disabled={record.status !== 'Pending'}>
            Từ chối
          </Button>
          <Button
            type='text'
            icon={<EditOutlined style={{ color: '#1890ff' }} />}
            onClick={() => handleEdit(record)}
          />
          {record.status === 'Rejected' && record.rejectionReasons && record.rejectionReasons.length > 0 && (
            <Button size='small' icon={<EyeOutlined />} onClick={() => handleViewRejectionHistory(record)}>
              Lý do
            </Button>
          )}
          <Popconfirm
            title='Bạn có chắc chắn muốn xóa đơn này?'
            onConfirm={() => handleDelete(record.id)}
            okText='Xóa'
            cancelText='Hủy'
          >
            <Button danger type='text' size='small' icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <Space>
          {clubName && (
            <Button icon={<ArrowLeftOutlined />} onClick={() => history.push('/th05/danh-sach-cau-lac-bo')}>
              Quay lại
            </Button>
          )}
          <h2 style={{ margin: 0 }}>Quản lý đơn đăng ký thành viên {clubFilter ? `- ${clubFilter}` : ''}</h2>
        </Space>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Tạo đơn mới
        </Button>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <Input.Search
          placeholder='Tìm theo tên, email, SDT...'
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 250 }}
          allowClear
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: '4px 11px',
            borderRadius: '4px',
            border: '1px solid #d9d9d9',
          }}
        >
          <option value=''>Trạng thái</option>
          <option value='Pending'>Chờ duyệt</option>
          <option value='Approved'>Được duyệt</option>
          <option value='Rejected'>Từ chối</option>
        </select>
        <select
          value={clubFilter}
          onChange={(e) => setClubFilter(e.target.value)}
          style={{
            padding: '4px 11px',
            borderRadius: '4px',
            border: '1px solid #d9d9d9',
          }}
        >
          <option value=''>Tất cả CLB</option>
          {clubs.map(club => <option key={club} value={club}>{club}</option>)}
        </select>
      </div>

      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey={(record) => record.id || ''}
        scroll={{ x: 1400 }}
        pagination={{ pageSize: 10 }}
        bordered
      />

      <RegistrationForm
        visible={registrationFormVisible}
        record={selectedRecord}
        isEditing={!!selectedRecord}
        onClose={() => setRegistrationFormVisible(false)}
        onSubmit={handleFormSubmit}
        clubs={clubs}
      />

      <RejectionModal
        visible={rejectionModalVisible}
        record={selectedRecord}
        onClose={() => setRejectionModalVisible(false)}
        onSubmit={handleRejectionSubmit}
      />

      <RejectionHistoryModal
        visible={rejectionHistoryModalVisible}
        record={selectedRecord}
        onClose={() => setRejectionHistoryModalVisible(false)}
      />
    </div>
  );
};

export default QuanLyDonDangKyThanhVien;
