import React from 'react';
import { Table, Button, Space, Tag, Tooltip, Input } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Employee, Service } from '../types';

interface EmployeeListProps {
  employees: Employee[];
  services: Service[];
  onAdd: () => void;
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
  searchText: string;
  setSearchText: (text: string) => void;
}

const dayNames = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

const EmployeeList: React.FC<EmployeeListProps> = ({
  employees,
  services,
  onAdd,
  onEdit,
  onDelete,
  searchText,
  setSearchText,
}) => {
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchText.toLowerCase()) ||
    emp.phone.includes(searchText) ||
    emp.email.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: 'STT',
      key: 'stt',
      width: 60,
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Họ tên',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Giới hạn khách/ngày',
      dataIndex: 'maxCustomersPerDay',
      key: 'maxCustomersPerDay',
      render: (value: number) => <Tag color="blue">{value} khách</Tag>,
    },
    {
      title: 'Dịch vụ',
      dataIndex: 'services',
      key: 'services',
      render: (serviceIds: string[]) => (
        <Space wrap>
          {serviceIds.map((id) => {
            const service = services.find((s) => s.id === id);
            return service ? (
              <Tag key={id} color="green">{service.name}</Tag>
            ) : null;
          })}
        </Space>
      ),
    },
    {
      title: 'Lịch làm việc',
      dataIndex: 'workSchedule',
      key: 'workSchedule',
      render: (schedule: any[]) => (
        <Tooltip
          title={
            <div>
              {schedule.map((ws, idx) => (
                <div key={idx}>
                  {dayNames[ws.dayOfWeek]}: {ws.startTime} - {ws.endTime}
                </div>
              ))}
            </div>
          }
        >
          <Tag color="purple">{schedule.length} ngày/tuần</Tag>
        </Tooltip>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'success' : 'default'}>
          {isActive ? 'Hoạt động' : 'Ngừng'}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 120,
      render: (_: any, record: Employee) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Input
          placeholder="Tìm kiếm nhân viên..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
          allowClear
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          Thêm nhân viên
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={filteredEmployees}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

export default EmployeeList;