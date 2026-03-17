import { Button, Card, Checkbox, Form, Input, InputNumber, Space, Switch, TimePicker } from 'antd';
import moment from 'moment';
import React from 'react';
import { Employee, Service, WorkSchedule } from '../types';

interface EmployeeFormProps {
  employee?: Employee | null;
  services: Service[];
  onSubmit: (values: Employee) => void;
  onCancel: () => void;
}

const daysOfWeek = [
  { label: 'Chủ nhật', value: 0 },
  { label: 'Thứ 2', value: 1 },
  { label: 'Thứ 3', value: 2 },
  { label: 'Thứ 4', value: 3 },
  { label: 'Thứ 5', value: 4 },
  { label: 'Thứ 6', value: 5 },
  { label: 'Thứ 7', value: 6 },
];

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, services, onSubmit, onCancel }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (employee) {
      const workScheduleValues: Record<number, { startTime: string; endTime: string }> = {};
      employee.workSchedule.forEach((ws: WorkSchedule) => {
        workScheduleValues[ws.dayOfWeek] = [
          moment(ws.startTime, 'HH:mm'),
          moment(ws.endTime, 'HH:mm'),
        ] as any;
      });

      form.setFieldsValue({
        ...employee,
        services: employee.services,
        workSchedule: workScheduleValues,
      });
    } else {
      form.resetFields();
    }
  }, [employee, form]);

  const handleSubmit = (values: any) => {
    const workSchedule: WorkSchedule[] = [];
    Object.entries(values.workSchedule || {}).forEach(([day, time]: [string, any]) => {
      if (time && time[0] && time[1]) {
        const startTime = typeof time[0] === 'object' && time[0]?.format
          ? time[0].format('HH:mm')
          : time[0];
        const endTime = typeof time[1] === 'object' && time[1]?.format
          ? time[1].format('HH:mm')
          : time[1];

        if (startTime && endTime) {
          workSchedule.push({
            dayOfWeek: parseInt(day),
            startTime,
            endTime,
          });
        }
      }
    });

    const newEmployee: Employee = {
      id: employee?.id || Date.now().toString(),
      name: values.name,
      phone: values.phone,
      email: values.email,
      address: values.address,
      maxCustomersPerDay: values.maxCustomersPerDay,
      workSchedule,
      services: values.services || [],
      isActive: values.isActive !== false,
    };

    onSubmit(newEmployee);
  };

  return (
    <Card title={employee ? 'Sửa nhân viên' : 'Thêm nhân viên'} style={{ maxWidth: 800 }}>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item name="name" label="Họ tên" rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
          <Input placeholder="Nhập họ tên" />
        </Form.Item>

        <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}>
          <Input placeholder="Nhập số điện thoại" />
        </Form.Item>

        <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ' }]}>
          <Input placeholder="Nhập email" />
        </Form.Item>

        <Form.Item name="address" label="Địa chỉ">
          <Input placeholder="Nhập địa chỉ" />
        </Form.Item>

        <Form.Item name="maxCustomersPerDay" label="Giới hạn khách/ngày" rules={[{ required: true, message: 'Vui lòng nhập giới hạn' }]}>
          <InputNumber min={1} max={50} style={{ width: '100%' }} placeholder="Số khách tối đa/ngày" />
        </Form.Item>

        <Form.Item name="services" label="Dịch vụ đảm nhiệm">
          <Checkbox.Group>
            <Space direction="vertical">
              {services.map((service) => (
                <Checkbox key={service.id} value={service.id}>
                  {service.name} - {service.price.toLocaleString()}đ ({service.duration} phút)
                </Checkbox>
              ))}
            </Space>
          </Checkbox.Group>
        </Form.Item>

        <Form.Item label="Lịch làm việc">
          <Space direction="vertical" style={{ width: '100%' }}>
            {daysOfWeek.map((day) => (
              <div key={day.value} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 80 }}>{day.label}</span>
                <Form.Item name={['workSchedule', day.value]} noStyle>
                  <TimePicker.RangePicker format="HH:mm" placeholder={['Bắt đầu', 'Kết thúc']} />
                </Form.Item>
              </div>
            ))}
          </Space>
        </Form.Item>

        <Form.Item name="isActive" label="Trạng thái" valuePropName="checked">
          <Switch checkedChildren="Hoạt động" unCheckedChildren="Ngừng hoạt động" />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">
              {employee ? 'Cập nhật' : 'Thêm mới'}
            </Button>
            <Button onClick={onCancel}>Hủy</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default EmployeeForm;