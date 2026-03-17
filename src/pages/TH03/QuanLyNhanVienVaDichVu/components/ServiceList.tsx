import React from 'react';
import { Table, Button, Space, Tag, Input } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Service } from '../types';

interface ServiceListProps {
  services: Service[];
  onAdd: () => void;
  onEdit: (service: Service) => void;
  onDelete: (id: string) => void;
  searchText: string;
  setSearchText: (text: string) => void;
}

const ServiceList: React.FC<ServiceListProps> = ({
  services,
  onAdd,
  onEdit,
  onDelete,
  searchText,
  setSearchText,
}) => {
  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: 'STT',
      key: 'stt',
      width: 60,
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Tên dịch vụ',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Giá tiền',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => (
        <Tag color="blue">{price.toLocaleString()} VNĐ</Tag>
      ),
    },
    {
      title: 'Thời gian thực hiện',
      dataIndex: 'duration',
      key: 'duration',
      render: (duration: number) => (
        <Tag color="green">{duration} phút</Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 120,
      render: (_: any, record: Service) => (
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
          placeholder="Tìm kiếm dịch vụ..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
          allowClear
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          Thêm dịch vụ
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={filteredServices}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

export default ServiceList;