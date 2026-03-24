import { CalendarOutlined, FileTextOutlined, ReloadOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Col, Divider, Form, Input, Row, Space } from 'antd';
import React from 'react';

interface TraCuuFormProps {
  form: ReturnType<typeof Form.useForm>[0];
  onSearch: () => void;
  onReset: () => void;
}

const TraCuuForm: React.FC<TraCuuFormProps> = ({ form, onSearch, onReset }) => {
  return (
    <Form form={form} layout='vertical'>
      <Row gutter={16}>
        <Col xs={24} sm={12} md={8}>
          <Form.Item name='soHieuVanBang' label='Số hiệu văn bằng'>
            <Input placeholder='VD: ABC123456' prefix={<FileTextOutlined />} />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Form.Item name='soVaoSo' label='Số vào sổ'>
            <Input type='number' placeholder='VD: 1' />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Form.Item name='maSinhVien' label='Mã sinh viên'>
            <Input placeholder='VD: B24DCCC157' prefix={<UserOutlined />} />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Form.Item name='hoTen' label='Họ tên'>
            <Input placeholder='VD: Nguyễn Văn A' />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Form.Item name='ngaySinh' label='Ngày sinh'>
            <Input type='date' prefix={<CalendarOutlined />} />
          </Form.Item>
        </Col>
      </Row>
      <Divider style={{ margin: '16px 0' }} />
      <Row gutter={16}>
        <Col span={24} style={{ textAlign: 'right' }}>
          <Space>
            <Button onClick={onReset} icon={<ReloadOutlined />}>
              Đặt lại
            </Button>
            <Button type='primary' onClick={onSearch} icon={<SearchOutlined />}>
              Tìm kiếm
            </Button>
          </Space>
        </Col>
      </Row>
    </Form>
  );
};

export default TraCuuForm;
