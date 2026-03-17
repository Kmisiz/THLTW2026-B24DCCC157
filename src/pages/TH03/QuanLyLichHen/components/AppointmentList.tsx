import { DeleteOutlined, EditOutlined, PlusOutlined, StarOutlined } from '@ant-design/icons';
import { Button, Form, message, Modal, Rate, Select, Space, Table, Tag } from 'antd';
import React, { useState } from 'react';
import {
	Appointment,
	AppointmentStatus,
	generateId,
	getRatingsFromStorage,
	Rating,
	saveRatingsToStorage,
} from '../types';
import RatingForm from '../../DanhGiaDichVuNhanVien/component/RatingForm';
import TextArea from 'antd/lib/input/TextArea';
import { PresetStatusColorTypes } from 'antd/lib/_util/colors';

interface AppointmentListProps {
	appointments: Appointment[];
	onAdd: () => void;
	onEdit: (appointment: Appointment) => void;
	onDelete: (id: string) => void;
	onStatusChange: (id: string, status: AppointmentStatus) => void;
}

interface RatingFormState {
	rating: number;
	comment: string;
}

const AppointmentList: React.FC<AppointmentListProps> = ({ appointments, onAdd, onEdit, onDelete, onStatusChange }) => {
	const [evalModalVisible, setEvalModalVisible] = useState(false);
	const [currentApptForEval, setCurrentApptForEval] = useState<Appointment | null>(null);
	const [evalForm] = Form.useForm<RatingFormState>();

	const handleEvaluate = (appt: Appointment) => {
		const ratings = getRatingsFromStorage();
		if (ratings.some((r) => r.appointmentId === appt.id)) {
			message.info('Đã có đánh giá cho lịch hẹn này');
			return;
		}
		setCurrentApptForEval(appt);
		evalForm.resetFields();
		setEvalModalVisible(true);
	};

	const handleEvalSubmit = (values: RatingFormState) => {
		if (!currentApptForEval) return;
		const ratings = getRatingsFromStorage();
		const newRating: Rating = {
			id: generateId(),
			appointmentId: currentApptForEval.id,
			employeeId: currentApptForEval.employeeId,
			rating: values.rating,
			comment: values.comment || '',
			createdAt: new Date().toISOString().slice(0, 10),
		};
		saveRatingsToStorage([...ratings, newRating]);
		message.success('Cảm ơn bạn đã đánh giá!');
		setEvalModalVisible(false);
		evalForm.resetFields();
	};
	const columns = [
		{
			title: 'STT',
			key: 'stt',
			width: 60,
			render: (_: any, __: any, index: number) => index + 1,
		},
		{
			title: 'Khách hàng',
			key: 'customer',
			render: (_: any, record: Appointment) => (
				<div>
					<div>{record.customerName}</div>
					<div style={{ fontSize: 12, color: '#888' }}>{record.customerPhone}</div>
				</div>
			),
		},
		{
			title: 'Dịch vụ',
			key: 'service',
			render: (_: any, record: Appointment) => (
				<div>
					<div>{record.serviceName}</div>
					<div style={{ fontSize: 12, color: '#888' }}>
						{record.serviceDuration} phút - {record.servicePrice.toLocaleString()} VNĐ
					</div>
				</div>
			),
		},
		{
			title: 'Ngày',
			dataIndex: 'date',
			key: 'date',
		},
		{
			title: 'Giờ',
			key: 'time',
			render: (_: any, record: Appointment) => `${record.time} - ${record.endTime}`,
		},
		{
			title: 'Nhân viên',
			dataIndex: 'employeeName',
			key: 'employeeName',
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: AppointmentStatus) => <Tag color={PresetStatusColorTypes[status]}>{statusLabels[status]}</Tag>,
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: 150,
			render: (_: any, record: Appointment) => (
				<Space>
					<Select
						value={record.status}
						onChange={(value) => onStatusChange(record.id, value)}
						style={{ width: 110 }}
						size='small'
					>
						<Select.Option value='pending'>Chờ duyệt</Select.Option>
						<Select.Option value='confirmed'>Xác nhận</Select.Option>
						<Select.Option value='completed'>Hoàn thành</Select.Option>
						<Select.Option value='cancelled'>Hủy</Select.Option>
					</Select>
					{record.status === 'completed' && (
						<Button type='text' icon={<StarOutlined />} onClick={() => handleEvaluate(record)}>
							Đánh giá
						</Button>
					)}
					<Button type='text' icon={<EditOutlined />} onClick={() => onEdit(record)} />
					<Button type='text' danger icon={<DeleteOutlined />} onClick={() => onDelete(record.id)} />
				</Space>
			),
		},
	];

	return (
		<div>
			<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'flex-end' }}>
				<Button type='primary' icon={<PlusOutlined />} onClick={onAdd}>
					Đặt lịch
				</Button>
			</div>
			<Table columns={columns} dataSource={appointments} rowKey='id' pagination={{ pageSize: 10 }} />

			<Modal
				title='Đánh giá dịch vụ'
				visible={evalModalVisible}
				onCancel={() => {
					setEvalModalVisible(false);
					evalForm.resetFields();
				}}
				footer={null}
				width={500}
			>
				{currentApptForEval && (
					<div style={{ marginBottom: 16 }}>
						<p>
							<strong>Lịch hẹn:</strong> {currentApptForEval.date} - {currentApptForEval.customerName}
						</p>
						<p>
							<strong>Dịch vụ:</strong> {currentApptForEval.serviceName} -{' '}
							{currentApptForEval.servicePrice.toLocaleString()} VNĐ
						</p>
						<p>
							<strong>Nhân viên:</strong> {currentApptForEval.employeeName}
						</p>
					</div>
				)}
				<Form form={evalForm} onFinish={handleEvalSubmit} layout='vertical'>
					<Form.Item
						label='Điểm đánh giá'
						name='rating'
						rules={[{ required: true, message: 'Vui lòng chọn điểm đánh giá' }]}
					>
						<Rate />
					</Form.Item>
					<Form.Item label='Nhận xét' name='comment'>
						<TextArea rows={3} placeholder='Nhập nhận xét của bạn (không bắt buộc)' />
					</Form.Item>
					<Form.Item>
						<Space>
							<Button type='primary' htmlType='submit'>
								Gửi đánh giá
							</Button>
							<Button
								onClick={() => {
									setEvalModalVisible(false);
									evalForm.resetFields();
								}}
							>
								Hủy
							</Button>
						</Space>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default AppointmentList;
