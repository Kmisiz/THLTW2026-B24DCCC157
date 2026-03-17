import { Button, Card, Divider, Form, Input, Select, Space, Typography } from 'antd';
import React from 'react';
import type { Employee, Service } from '../../QuanLyNhanVienVaDichVu/types';
import type { AppointmentFormState } from '../types';

const { Text } = Typography;

interface AppointmentFormProps {
	formState: AppointmentFormState;
	employees: Employee[];
	services: Service[];
	onSubmit: (values: AppointmentFormState) => void;
	onCancel: () => void;
}

const AppointmentForm: React.FC<AppointmentFormProps> = ({ formState, employees, services, onSubmit, onCancel }) => {
	const [form] = Form.useForm();
	const selectedServiceId = Form.useWatch('serviceId', form) || formState.serviceId;

	React.useEffect(() => {
		form.setFieldsValue(formState);
	}, [formState, form]);

	const selectedService = services.find((s) => s.id === selectedServiceId);
	const availableEmployees =
		selectedServiceId && selectedServiceId !== ''
			? employees.filter((emp) => emp.services.includes(selectedServiceId) && emp.isActive)
			: [];

	React.useEffect(() => {
		if (!selectedServiceId) return;

		if (availableEmployees.length === 1) {
			const currentEmployeeId = form.getFieldValue('employeeId');
			if (currentEmployeeId !== availableEmployees[0].id) {
				form.setFieldsValue({ employeeId: availableEmployees[0].id });
			}
		} else {
			const currentEmployeeId = form.getFieldValue('employeeId');
			if (currentEmployeeId && !availableEmployees.some((emp) => emp.id === currentEmployeeId)) {
				form.setFieldsValue({ employeeId: undefined });
			}
		}
	}, [selectedServiceId, availableEmployees, form]);

	const renderServiceOption = (service: Service) => {
		const emps = employees.filter((emp) => emp.services.includes(service.id) && emp.isActive);
		const employeeNames = emps.map((e) => e.name).join(', ');
		return (
			<Select.Option key={service.id} value={service.id}>
				<div style={{ padding: '4px 0' }}>
					<div>
						<strong>{service.name}</strong>
					</div>
					<div style={{ fontSize: 12, color: '#888' }}>
						{service.price.toLocaleString()} VNĐ | {service.duration} phút | NV: {employeeNames || 'Chưa có'}
					</div>
				</div>
			</Select.Option>
		);
	};

	return (
		<Form form={form} layout='vertical' onFinish={onSubmit} initialValues={formState}>
			<Form.Item
				label='Tên khách hàng'
				name='customerName'
				rules={[{ required: true, message: 'Vui lòng nhập tên khách hàng' }]}
			>
				<Input placeholder='Nhập tên khách hàng' />
			</Form.Item>
			<Form.Item
				label='Số điện thoại'
				name='customerPhone'
				rules={[
					{ required: true, message: 'Vui lòng nhập số điện thoại' },
					{ pattern: /^0\d{9}$/, message: 'Số điện thoại phải có 10 số và bắt đầu bằng 0' },
				]}
			>
				<Input placeholder='Nhập số điện thoại' maxLength={10} />
			</Form.Item>
			<Form.Item label='Chọn dịch vụ' name='serviceId' rules={[{ required: true, message: 'Vui lòng chọn dịch vụ' }]}>
				<Select
					placeholder='-- Chọn dịch vụ --'
					onChange={(value) => {
						form.setFieldsValue({ serviceId: value, employeeId: undefined });
					}}
				>
					{services.map(renderServiceOption)}
				</Select>
			</Form.Item>

			{selectedService && (
				<>
					<Divider orientation='left'>Thông tin dịch vụ</Divider>
					<Card size='small' style={{ marginBottom: 16, background: '#e6f7ff', border: '1px solid #91d5ff' }}>
						<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
							<div>
								<Text type='secondary'>Tên dịch vụ:</Text>
								<div>
									<Text strong>{selectedService.name}</Text>
								</div>
							</div>
							<div>
								<Text type='secondary'>Giá tiền:</Text>
								<div>
									<Text strong>{selectedService.price.toLocaleString()} VNĐ</Text>
								</div>
							</div>
							<div>
								<Text type='secondary'>Thời gian:</Text>
								<div>
									<Text strong>{selectedService.duration} phút</Text>
								</div>
							</div>
							<div>
								<Text type='secondary'>Nhân viên:</Text>
								<div>
									{availableEmployees.length === 0 ? (
										<Text type='danger'>Không có nhân viên</Text>
									) : availableEmployees.length === 1 ? (
										<Text strong style={{ color: 'green' }}>
											{availableEmployees[0].name} (Tự động)
										</Text>
									) : (
										availableEmployees.map((e) => e.name).join(', ')
									)}
								</div>
							</div>
						</div>
					</Card>
				</>
			)}

			<Form.Item label='Ngày đặt' name='date' rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
				<Input type='date' style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item label='Giờ đặt' name='time' rules={[{ required: true, message: 'Vui lòng chọn giờ' }]}>
				<Input type='time' style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item
				label='Nhân viên phục vụ'
				name='employeeId'
				rules={[{ required: true, message: 'Vui lòng chọn nhân viên' }]}
			>
				<Select
					placeholder={!selectedServiceId ? 'Vui lòng chọn dịch vụ trước' : '-- Chọn nhân viên --'}
					disabled={!selectedServiceId}
					onChange={(value) => {
						form.setFieldsValue({ employeeId: value });
					}}
					notFoundContent={
						selectedServiceId && availableEmployees.length === 0 ? 'Không có nhân viên nào có thể thực hiện' : undefined
					}
				>
					{availableEmployees.map((emp) => (
						<Select.Option key={emp.id} value={emp.id}>
							{emp.name}
						</Select.Option>
					))}
				</Select>
			</Form.Item>

			<Form.Item>
				<Space>
					<Button type='primary' htmlType='submit'>
						Đặt Lịch
					</Button>
					<Button onClick={onCancel}>Hủy</Button>
				</Space>
			</Form.Item>
		</Form>
	);
};

export default AppointmentForm;
