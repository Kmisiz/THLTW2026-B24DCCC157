import React from 'react';
import { Card, Button, Space, Tag, Typography, Empty } from 'antd';
import { EditOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { Employee, Service } from '../types';

const { Text, Title } = Typography;

interface EmployeeItemProps {
  employee: Employee;
  services: Service[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

const dayNames = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

const EmployeeItem: React.FC<EmployeeItemProps> = ({ employee, services, onEdit, onDelete }) => {
  const employeeServices = services.filter((s) => employee.services.includes(s.id));

  const formatSchedule = () => {
    if (employee.workSchedule.length === 0) return 'Chưa có lịch';
    return employee.workSchedule
      .sort((a, b) => a.dayOfWeek - b.dayOfWeek)
      .map((ws) => `${dayNames[ws.dayOfWeek]}: ${ws.startTime} - ${ws.endTime}`)
      .join(', ');
  };

  return (
    <Card
      size="small"
      style={{ marginBottom: 12 }}
      extra={
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => onEdit(employee)}>
            Sửa
          </Button>
          <Button type="link" danger icon={<DeleteOutlined />} onClick={() => onDelete(employee.id)}>
            Xóa
          </Button>
        </Space>
      }
    >
      <Space direction="vertical" style={{ width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <UserOutlined />
          <Title level={5} style={{ margin: 0 }}>{employee.name}</Title>
          <Tag color={employee.isActive ? 'green' : 'red'}>
            {employee.isActive ? 'Hoạt động' : 'Ngừng'}
          </Tag>
        </div>

        <Text>📞 {employee.phone}</Text>
        <Text>📧 {employee.email}</Text>
        <Text>📍 {employee.address}</Text>
        <Text>👥 Giới hạn: <Text strong>{employee.maxCustomersPerDay}</Text> khách/ngày</Text>

        <div>
          <Text strong>Lịch làm việc: </Text>
          <Text>{formatSchedule()}</Text>
        </div>

        <div>
          <Text strong>Dịch vụ: </Text>
          {employeeServices.length > 0 ? (
            <Space wrap>
              {employeeServices.map((service) => (
                <Tag key={service.id} color="blue">
                  {service.name} ({service.price.toLocaleString()}đ)
                </Tag>
              ))}
            </Space>
          ) : (
            <Text type="secondary">Chưa có dịch vụ</Text>
          )}
        </div>
      </Space>
    </Card>
  );
};

export default EmployeeItem;