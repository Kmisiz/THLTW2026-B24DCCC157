import React from 'react';
import { Form, Input, InputNumber, Button, Card, Space, Switch } from 'antd';
import { Service } from '../types';

interface ServiceFormProps {
  service?: Service | null;
  onSubmit: (values: Service) => void;
  onCancel: () => void;
}

const ServiceForm: React.FC<ServiceFormProps> = ({ service, onSubmit, onCancel }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (service) {
      form.setFieldsValue(service);
    } else {
      form.resetFields();
    }
  }, [service, form]);

  const handleSubmit = (values: any) => {
    const newService: Service = {
      id: service?.id || Date.now().toString(),
      name: values.name,
      price: values.price,
      duration: values.duration,
    };
    onSubmit(newService);
  };

  return (
    <Card title={service ? 'Sửa dịch vụ' : 'Thêm dịch vụ'} style={{ maxWidth: 500 }}>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          name="name"
          label="Tên dịch vụ"
          rules={[{ required: true, message: 'Vui lòng nhập tên dịch vụ' }]}
        >
          <Input placeholder="Nhập tên dịch vụ" />
        </Form.Item>

        <Form.Item
          name="price"
          label="Giá tiền (VNĐ)"
          rules={[{ required: true, message: 'Vui lòng nhập giá tiền' }]}
        >
          <InputNumber
            min={0}
            step={10000}
            style={{ width: '100%' }}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value?.replace(/\$\s?|(,*)/g, '') as any}
            placeholder="Nhập giá tiền"
          />
        </Form.Item>

        <Form.Item
          name="duration"
          label="Thời gian thực hiện (phút)"
          rules={[{ required: true, message: 'Vui lòng nhập thời gian' }]}
        >
          <InputNumber min={1} max={480} style={{ width: '100%' }} placeholder="Thời gian (phút)" />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">
              {service ? 'Cập nhật' : 'Thêm mới'}
            </Button>
            <Button onClick={onCancel}>Hủy</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default ServiceForm;