import { Form, Input, Modal, Select, message } from 'antd';
import React, { useEffect } from 'react';
import type { IMemberRegistration } from '../types';

interface RegistrationFormProps {
  visible: boolean;
  record?: IMemberRegistration;
  onClose: () => void;
  onSubmit: (values: IMemberRegistration) => void;
  isEditing?: boolean;
  clubs: string[];
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ visible, record, onClose, onSubmit, isEditing, clubs }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (record) {
        form.setFieldsValue({
          name: record.name,
          email: record.email,
          phone: record.phone,
          gender: record.gender,
          address: record.address,
          schoolId: record.schoolId,
          club: record.club,
          reason: record.reason,
          notes: record.notes,
        });
      } else {
        form.resetFields();
      }
    }
  }, [visible, record, form]);

  const handleSubmit = () => {
    form
      .validateFields()
      .then((values) => {
        onSubmit(values as IMemberRegistration);
        form.resetFields();
        onClose();
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
        message.error('Vui lòng điền đầy đủ các thông tin bắt buộc');
      });
  };

  return (
    <Modal
      title={isEditing ? 'Chỉnh sửa đơn đăng ký' : 'Tạo đơn đăng ký mới'}
      visible={visible}
      onCancel={onClose}
      onOk={handleSubmit}
      okText='Lưu'
      cancelText='Hủy'
      destroyOnClose
    >
      <Form form={form} layout='vertical'>
        <Form.Item label='Họ tên' name='name' rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
          <Input placeholder='Nhập họ tên' />
        </Form.Item>

        <Form.Item
          label='Email'
          name='email'
          rules={[
            { required: true, message: 'Vui lòng nhập email' },
            { type: 'email', message: 'Email không hợp lệ' },
          ]}
        >
          <Input placeholder='Nhập email' />
        </Form.Item>

        <Form.Item label='SDT' name='phone' rules={[{ required: true, message: 'Vui lòng nhập SDT' }]}>
          <Input placeholder='Nhập SDT' />
        </Form.Item>

        <Form.Item label='Giới tính' name='gender' rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}>
          <Select placeholder='Chọn giới tính'>
            <Select.Option value='Nam'>Nam</Select.Option>
            <Select.Option value='Nữ'>Nữ</Select.Option>
            <Select.Option value='Khác'>Khác</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item label='Địa chỉ' name='address' rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}>
          <Input placeholder='Nhập địa chỉ' />
        </Form.Item>

        <Form.Item label='Số trường' name='schoolId' rules={[{ required: true, message: 'Vui lòng nhập số trường' }]}>
          <Input placeholder='Nhập số trường' />
        </Form.Item>

        <Form.Item label='Câu lạc bộ' name='club' rules={[{ required: true, message: 'Vui lòng chọn câu lạc bộ' }]}>
          <Select placeholder='Chọn câu lạc bộ'>
            {clubs.map((club) => (
              <Select.Option key={club} value={club}>
                {club}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label='Lý do đăng ký'
          name='reason'
          rules={[{ required: true, message: 'Vui lòng nhập lý do đăng ký' }]}
        >
          <Input.TextArea placeholder='Nhập lý do đăng ký' rows={3} />
        </Form.Item>

        <Form.Item label='Ghi chú' name='notes'>
          <Input.TextArea placeholder='Ghi chú (tùy chọn)' rows={2} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default RegistrationForm;
