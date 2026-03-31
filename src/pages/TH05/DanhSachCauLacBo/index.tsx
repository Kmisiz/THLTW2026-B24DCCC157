import { DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined, SolutionOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, Button, Form, Input, message, Modal, Popconfirm, Space, Table, Tag, Tooltip } from 'antd';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { history } from 'umi';
import ClubForm from './components/ClubForm';
import type { IClub } from './types';

const STORAGE_KEY = 'th05_clubs';

const mockData: IClub[] = [
  {
    id: '1',
    avatar:
      'data:image/png;base64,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',
    name: 'Câu lạc bộ Tin học',
    establishedDate: '2020-09-01',
    description: '<p>Câu lạc bộ Tin học là nơi sinh viên giao lưu và học hỏi kiến thức công nghệ.</p>',
    leader: 'Nguyễn Văn A',
    isActive: true,
    activities: '<ul><li>Tổ chức workshop hàng tháng</li><li>Hackathon giữa kỳ</li></ul>',
  },
  {
    id: '2',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0CgLXoYGcCzNjNvGoWcbiW5HTtsdfTvU_nw&s',
    name: 'Câu lạc bộ Tiếng Anh',
    establishedDate: '2021-03-15',
    description: '<p>CLB Tiếng Anh cung cấp môi trường tốt nhất để rèn luyện kỹ năng giao tiếp.</p>',
    leader: 'Trần Thị B',
    isActive: false,
    activities: '',
  },
];

const DanhSachCauLacBo: React.FC = () => {
  const [data, setData] = useState<IClub[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<IClub | null>(null);
  const [viewingRecord, setViewingRecord] = useState<IClub | null>(null);
  const [searchText, setSearchText] = useState('');
  const [form] = Form.useForm();

  // Load data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        setData(mockData);
      }
    } else {
      setData(mockData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
    }
  }, []);

  const saveToLocalStorage = (newData: IClub[]) => {
    setData(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
  };

  const handleAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record: IClub) => {
    setEditingRecord(record);
    form.setFieldsValue({
      ...record,
      establishedDate: record.establishedDate ? moment(record.establishedDate) : null,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    const newData = data.filter((item) => item.id !== id);
    saveToLocalStorage(newData);
    message.success('Xóa câu lạc bộ thành công');
  };

  const handleViewMembers = (record: IClub) => {
    setViewingRecord(record);
    setIsViewModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const formattedValues = {
        ...values,
        establishedDate: values.establishedDate ? values.establishedDate.format('YYYY-MM-DD') : '',
        activities: values.isActive ? values.activities : '',
      };

      if (editingRecord) {
        const newData = data.map((item) => (item.id === editingRecord.id ? { ...item, ...formattedValues } : item));
        saveToLocalStorage(newData);
        message.success('Cập nhật câu lạc bộ thành công');
      } else {
        const newClub: IClub = {
          ...formattedValues,
          id: Date.now().toString(),
        };
        const newData = [...data, newClub];
        saveToLocalStorage(newData);
        message.success('Thêm câu lạc bộ mới thành công');
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Validate Failed:', error);
      message.error('Vui lòng kiểm tra lại thông tin nhập');
    }
  };

  const columns = [
    {
      title: 'Ảnh đại diện',
      dataIndex: 'avatar',
      key: 'avatar',
      width: 100,
      render: (text: string) => (
        <Avatar size={50} src={text} icon={<UserOutlined />} style={{ border: '1px solid #f0f0f0' }} />
      ),
    },
    {
      title: 'Tên câu lạc bộ',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: IClub, b: IClub) => a.name.localeCompare(b.name),
      render: (text: string) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
      title: 'Ngày thành lập',
      dataIndex: 'establishedDate',
      key: 'establishedDate',
      sorter: (a: IClub, b: IClub) => a.establishedDate.localeCompare(b.establishedDate),
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      render: (text: string) => (
        <div
          style={{ maxWidth: 250, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
          dangerouslySetInnerHTML={{ __html: text }}
        />
      ),
    },
    { title: 'Chủ nhiệm CLB', dataIndex: 'leader', key: 'leader' },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (value: boolean) => <Tag color={value ? 'green' : 'red'}>{value ? 'Hoạt động' : 'Ngừng hoạt động'}</Tag>,
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 250,
      fixed: 'right' as const,
      render: (_: unknown, record: IClub) => (
        <Space>
          <Tooltip title="Sửa">
            <Button type='text' icon={<EditOutlined style={{ color: '#1890ff' }} />} onClick={() => handleEdit(record)} />
          </Tooltip>
          <Tooltip title="Xem chi tiết">
            <Button type='text' icon={<EyeOutlined style={{ color: '#52c41a' }} />} onClick={() => handleViewMembers(record)} />
          </Tooltip>
          <Tooltip title="Đơn đăng ký">
            <Button
              type='text'
              icon={<SolutionOutlined style={{ color: '#faad14' }} />}
              onClick={() => history.push(`/th05/quan-ly-don-dang-ky-thanh-vien/${record.name}`)}
            />
          </Tooltip>
          <Tooltip title="Thành viên">
            <Button
              type='text'
              icon={<TeamOutlined style={{ color: '#722ed1' }} />}
              onClick={() => history.push(`/th05/quan-ly-thanh-vien-cau-lac-bo/${record.name}`)}
            />
          </Tooltip>
          <Popconfirm
            title='Bạn có chắc muốn xóa câu lạc bộ này?'
            onConfirm={() => handleDelete(record.id!)}
            okText='Xóa'
            cancelText='Hủy'
            okButtonProps={{ danger: true }}
          >
            <Tooltip title="Xóa">
              <Button type='text' danger icon={<DeleteOutlined />} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const filteredData = data.filter(
    (item) =>
      (item.name && item.name.toLowerCase().includes(searchText.toLowerCase())) ||
      (item.leader && item.leader.toLowerCase().includes(searchText.toLowerCase())),
  );

  return (
    <div style={{ padding: '24px', background: '#fff', borderRadius: '8px' }}>
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Space size='middle'>
          <Button type='primary' icon={<PlusOutlined />} onClick={handleAdd} size='large'>
            Thêm câu lạc bộ
          </Button>
          <Input.Search
            placeholder='Tìm theo tên CLB hoặc chủ nhiệm...'
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 350 }}
            allowClear
            size='large'
          />
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey='id'
        pagination={{
          pageSize: 5,
          showTotal: (total) => `Tổng cộng ${total} câu lạc bộ`,
        }}
        scroll={{ x: 1000 }}
        bordered
      />

      <Modal
        title={editingRecord ? 'Chỉnh sửa câu lạc bộ' : 'Thêm câu lạc bộ mới'}
        visible={isModalOpen}
        onOk={handleSubmit}
        onCancel={() => setIsModalOpen(false)}
        okText={editingRecord ? 'Cập nhật' : 'Thêm mới'}
        cancelText='Hủy'
        width={800}
        destroyOnClose
      >
        <div style={{ paddingTop: '20px' }}>
          <ClubForm form={form} />
        </div>
      </Modal>

      <Modal
        title='Chi tiết câu lạc bộ'
        visible={isViewModalOpen}
        onCancel={() => setIsViewModalOpen(false)}
        footer={[
          <Button key='close' onClick={() => setIsViewModalOpen(false)}>
            Đóng
          </Button>,
        ]}
        width={600}
      >
        {viewingRecord && (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <Avatar size={100} src={viewingRecord.avatar} icon={<UserOutlined />} style={{ marginBottom: 20 }} />
            <div style={{ textAlign: 'left', background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
              <p>
                <strong>Tên CLB:</strong> {viewingRecord.name}
              </p>
              <p>
                <strong>Chủ nhiệm:</strong> {viewingRecord.leader}
              </p>
              <p>
                <strong>Ngày thành lập:</strong> {viewingRecord.establishedDate}
              </p>
              <p>
                <strong>Trạng thái:</strong>
                <Tag color={viewingRecord.isActive ? 'green' : 'red'} style={{ marginLeft: 10 }}>
                  {viewingRecord.isActive ? 'Hoạt động' : 'Ngừng hoạt động'}
                </Tag>
              </p>
              <div style={{ marginTop: 15 }}>
                <strong>Mô tả:</strong>
                <div
                  style={{
                    marginTop: 5,
                    padding: '10px',
                    background: '#fff',
                    border: '1px solid #eee',
                    borderRadius: '4px',
                  }}
                  dangerouslySetInnerHTML={{ __html: viewingRecord.description }}
                />
              </div>
              {viewingRecord.isActive && viewingRecord.activities && (
                <div style={{ marginTop: 15 }}>
                  <strong>Hoạt động chính:</strong>
                  <div
                    style={{
                      marginTop: 5,
                      padding: '10px',
                      background: '#fff',
                      border: '1px solid #eee',
                      borderRadius: '4px',
                    }}
                    dangerouslySetInnerHTML={{ __html: viewingRecord.activities }}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DanhSachCauLacBo;
