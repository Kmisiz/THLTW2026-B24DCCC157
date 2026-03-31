import { ArrowLeftOutlined, DeleteOutlined, EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Input, message, Modal, Popconfirm, Space, Table, Tabs, Tag } from 'antd';
import React, { useEffect, useState } from 'react';
import { history, useParams } from 'umi';
import ChangeClubModal from './components/ChangeClubModal';
import type { IClubMember } from './types';

const STORAGE_KEY_REGISTRATIONS = 'th05_member_registrations';
const CLUB_STORAGE_KEY = 'th05_clubs';
const DEFAULT_CLUBS = ['Câu lạc bộ Tin học', 'Câu lạc bộ Tiếng Anh', 'Câu lạc bộ Thể thao', 'Câu lạc bộ Âm nhạc'];

const QuanLyThanhVienCauLacBo: React.FC = () => {
  const { clubName } = useParams<{ clubName?: string }>();
  const [members, setMembers] = useState<IClubMember[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [changeClubModalVisible, setChangeClubModalVisible] = useState(false);
  const [clubs, setClubs] = useState<string[]>(DEFAULT_CLUBS);
  const [activeTab, setActiveTab] = useState<string>(clubName || DEFAULT_CLUBS[0]);
  const [searchText, setSearchText] = useState('');
  const [viewingMember, setViewingMember] = useState<IClubMember | null>(null);

  // Load approved members from registrations and clubs from storage
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const savedRegs = localStorage.getItem(STORAGE_KEY_REGISTRATIONS);
    if (savedRegs) {
      try {
        const registrations = JSON.parse(savedRegs);
        const approvedMembers = registrations
          .filter((reg: any) => reg.status === 'Approved')
          .map((reg: any, index: number) => ({
            id: reg.id || `member-${index}`,
            name: reg.name,
            email: reg.email,
            phone: reg.phone,
            gender: reg.gender,
            address: reg.address,
            schoolId: reg.schoolId,
            club: reg.club,
            status: 'Approved' as const,
            joinDate: reg.createdAt,
            reason: reg.reason
          }));
        setMembers(approvedMembers);
      } catch {
        setMembers([]);
      }
    }

    const savedClubs = localStorage.getItem(CLUB_STORAGE_KEY);
    if (savedClubs) {
      try {
        const parsedClubs = JSON.parse(savedClubs);
        const clubNames = parsedClubs.map((c: any) => c.name);
        setClubs(clubNames);
        if (clubName && clubNames.includes(clubName)) {
          setActiveTab(clubName);
        } else if (!activeTab || !clubNames.includes(activeTab)) {
          setActiveTab(clubNames[0]);
        }
      } catch {
        setClubs(DEFAULT_CLUBS);
      }
    }
  };

  useEffect(() => {
    if (clubName && clubs.includes(clubName)) {
      setActiveTab(clubName);
    }
  }, [clubName, clubs]);

  const handleChangeClub = (club: string) => {
    const savedRegs = localStorage.getItem(STORAGE_KEY_REGISTRATIONS);
    if (savedRegs) {
      try {
        const registrations = JSON.parse(savedRegs);
        const updated = registrations.map((reg: any) =>
          selectedRowKeys.includes(reg.id) ? { ...reg, club } : reg
        );
        localStorage.setItem(STORAGE_KEY_REGISTRATIONS, JSON.stringify(updated));
        loadData(); // Reload from storage
        setSelectedRowKeys([]);
        setChangeClubModalVisible(false);
        message.success(`Đã thay đổi CLB cho ${selectedRowKeys.length} thành viên`);
      } catch (e) {
        message.error('Lỗi khi cập nhật CLB');
      }
    }
  };

  const handleDeleteMember = (memberId: string) => {
    const savedRegs = localStorage.getItem(STORAGE_KEY_REGISTRATIONS);
    if (savedRegs) {
      try {
        const registrations = JSON.parse(savedRegs);
        // Remove the member or set status back to pending/rejected?
        // Usually "delete from member list" means changing status or deleting registration.
        // Let's change status to 'Pending' so it disappears from this list but stays in system.
        const updated = registrations.map((reg: any) =>
          reg.id === memberId ? { ...reg, status: 'Pending' } : reg
        );
        localStorage.setItem(STORAGE_KEY_REGISTRATIONS, JSON.stringify(updated));
        loadData();
        message.success('Đã gỡ thành viên khỏi danh sách');
      } catch (e) {
        message.error('Lỗi khi xóa thành viên');
      }
    }
  };

  const getMembersByClub = (club: string) => {
    return members.filter((member) =>
      member.club === club &&
      (member.name.toLowerCase().includes(searchText.toLowerCase()) ||
        member.schoolId.toLowerCase().includes(searchText.toLowerCase()))
    );
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  const columns = [
    {
      title: 'Họ tên',
      dataIndex: 'name',
      key: 'name',
      width: 150,
      render: (text: string) => <span style={{ fontWeight: 500 }}>{text}</span>
    },
    {
      title: 'Số hiệu sinh viên',
      dataIndex: 'schoolId',
      key: 'schoolId',
      width: 120,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      width: 200,
    },
    {
      title: 'SDT',
      dataIndex: 'phone',
      key: 'phone',
      width: 120,
    },
    {
      title: 'Ngày tham gia',
      dataIndex: 'joinDate',
      key: 'joinDate',
      width: 120,
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render: (_: any, record: IClubMember) => (
        <Space>
          <Button type="text" icon={<EyeOutlined style={{ color: '#1890ff' }} />} onClick={() => setViewingMember(record)} />
          <Popconfirm
            title="Bạn có chắc chắn muốn gỡ thành viên này?"
            onConfirm={() => handleDeleteMember(record.id!)}
            okText="Gỡ"
            cancelText="Hủy"
          >
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      )
    }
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
          <h2 style={{ margin: 0 }}>Quản lý thành viên Câu lạc bộ</h2>
        </Space>

        <Space>
          <Input
            placeholder="Tìm theo tên, MSSV..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            style={{ width: 250 }}
            allowClear
          />
          <select
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
            style={{
              padding: '4px 11px',
              borderRadius: '4px',
              border: '1px solid #d9d9d9',
            }}
          >
            {clubs.map(club => <option key={club} value={club}>{club}</option>)}
          </select>
        </Space>
      </div>

      <div style={{ marginBottom: '15px' }}>
        {selectedRowKeys.length > 0 && (
          <Space>
            <Tag color="blue">Đang chọn {selectedRowKeys.length} thành viên</Tag>
            <Button type='primary' size="small" onClick={() => setChangeClubModalVisible(true)}>
              Chuyển CLB
            </Button>
          </Space>
        )}
      </div>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        type="card"
      >
        {clubs.map((club) => (
          <Tabs.TabPane tab={club} key={club}>
            <Table
              columns={columns}
              dataSource={getMembersByClub(club)}
              rowKey={(record) => record.id || ''}
              pagination={{ pageSize: 10 }}
              rowSelection={rowSelection}
              bordered
            />
          </Tabs.TabPane>
        ))}
      </Tabs>

      <ChangeClubModal
        visible={changeClubModalVisible}
        selectedCount={selectedRowKeys.length}
        clubs={clubs}
        onClose={() => setChangeClubModalVisible(false)}
        onSubmit={handleChangeClub}
      />

      <Modal
        title="Chi tiết thành viên"
        visible={!!viewingMember}
        onCancel={() => setViewingMember(null)}
        footer={[
          <Button key="close" onClick={() => setViewingMember(null)}>Đóng</Button>
        ]}
      >
        {viewingMember && (
          <div className="member-detail">
            <p><strong>Họ tên:</strong> {viewingMember.name}</p>
            <p><strong>MSSV:</strong> {viewingMember.schoolId}</p>
            <p><strong>Giới tính:</strong> {viewingMember.gender}</p>
            <p><strong>Email:</strong> {viewingMember.email}</p>
            <p><strong>Số điện thoại:</strong> {viewingMember.phone}</p>
            <p><strong>Địa chỉ:</strong> {viewingMember.address}</p>
            <p><strong>Câu lạc bộ:</strong> {activeTab}</p>
            <p><strong>Ngày tham gia:</strong> {viewingMember.joinDate}</p>
            <p><strong>Lý do tham gia:</strong></p>
            <div style={{ padding: '10px', background: '#f5f5f5', borderRadius: '4px' }}>
              {viewingMember.reason || 'Không có thông tin'}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default QuanLyThanhVienCauLacBo;
