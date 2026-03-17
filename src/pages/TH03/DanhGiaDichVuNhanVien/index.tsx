import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Form, Input, message, Modal, Rate, Select, Space, Table, Tag } from 'antd';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { Appointment, Rating } from '../QuanLyLichHen/types';
import {
	calculateAvgRating,
	generateId,
	getAppointmentsFromStorage,
	getEmployeesFromStorage,
	getRatingsFromStorage,
	saveRatingsToStorage,
} from '../QuanLyLichHen/types';
import type { Employee } from '../QuanLyNhanVienVaDichVu/types';

const { TextArea } = Input;

interface RatingWithDetails extends Rating {
	employeeName: string;
	serviceName: string;
	customerName: string;
	appointmentDate: string;
}

const DanhGiaDichVuNhanVien: React.FC = () => {
	const [employees, setEmployees] = useState<Employee[]>([]);
	const [ratings, setRatings] = useState<Rating[]>([]);
	const [appointments, setAppointments] = useState<Appointment[]>([]);

	// Modal states
	const [createModalVisible, setCreateModalVisible] = useState(false);
	const [replyModalVisible, setReplyModalVisible] = useState(false);
	const [selectedRating, setSelectedRating] = useState<Rating | null>(null);
	const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

	// Forms
	const [createForm] = Form.useForm();
	const [replyForm] = Form.useForm();

	const loadData = useCallback(() => {
		setEmployees(getEmployeesFromStorage());
		setRatings(getRatingsFromStorage());
		setAppointments(getAppointmentsFromStorage());
	}, []);

	useEffect(() => {
		loadData();
	}, [loadData]);

	// Lấy danh sách lịch hẹn đã hoàn thành chưa có đánh giá
	const availableAppointments = useMemo(() => {
		const ratedAppointmentIds = new Set(ratings.map((r) => r.appointmentId));
		return appointments.filter((a) => a.status === 'completed' && !ratedAppointmentIds.has(a.id));
	}, [appointments, ratings]);

	// Danh sách đánh giá với thông tin chi tiết
	const ratingList: RatingWithDetails[] = useMemo(() => {
		return ratings.map((rating) => {
			const appointment = appointments.find((a) => a.id === rating.appointmentId);
			const employee = employees.find((e) => e.id === rating.employeeId);
			return {
				...rating,
				employeeName: employee?.name ?? 'Unknown',
				serviceName: appointment?.serviceName ?? 'Unknown',
				customerName: appointment?.customerName ?? 'Unknown',
				appointmentDate: appointment?.date ?? '',
			};
		});
	}, [ratings, appointments, employees]);

	// Đánh giá của nhân viên được chọn
	const filteredRatings = useMemo(() => {
		if (!selectedEmployeeId) return ratingList;
		return ratingList.filter((r) => r.employeeId === selectedEmployeeId);
	}, [ratingList, selectedEmployeeId]);

	// Thống kê nhân viên
	const employeeStats = useMemo(() => {
		return employees
			.filter((e) => e.isActive)
			.map((employee) => ({
				...employee,
				avgRating: calculateAvgRating(employee.id),
				reviewCount: ratings.filter((r) => r.employeeId === employee.id).length,
			}));
	}, [employees, ratings]);

	// Xử lý tạo đánh giá
	const handleCreateRating = useCallback(
		(values: { appointmentId: string; rating: number; comment: string }) => {
			const appointment = appointments.find((a) => a.id === values.appointmentId);
			if (!appointment) {
				message.error('Không tìm thấy lịch hẹn');
				return;
			}

			const newRating: Rating = {
				id: generateId(),
				appointmentId: values.appointmentId,
				employeeId: appointment.employeeId,
				rating: values.rating,
				comment: values.comment,
				createdAt: new Date().toISOString().split('T')[0],
			};

			const updatedRatings = [...ratings, newRating];
			saveRatingsToStorage(updatedRatings);
			setRatings(updatedRatings);
			message.success('Đánh giá đã được tạo thành công');
			setCreateModalVisible(false);
			createForm.resetFields();
		},
		[appointments, ratings, createForm],
	);

	// Xử lý phản hồi đánh giá
	const handleReplySubmit = useCallback(
		(values: { reply: string }) => {
			if (!selectedRating) return;

			const updatedRatings = ratings.map((r) => (r.id === selectedRating.id ? { ...r, reply: values.reply } : r));
			saveRatingsToStorage(updatedRatings);
			setRatings(updatedRatings);
			message.success('Phản hồi đã được cập nhật');
			setReplyModalVisible(false);
			setSelectedRating(null);
			replyForm.resetFields();
		},
		[selectedRating, ratings, replyForm],
	);

	// Xử lý xóa đánh giá
	const handleDeleteRating = useCallback(
		(ratingId: string) => {
			Modal.confirm({
				title: 'Xác nhận xóa',
				content: 'Bạn có chắc chắn muốn xóa đánh giá này?',
				okText: 'Xóa',
				okType: 'danger',
				cancelText: 'Hủy',
				onOk: () => {
					const updatedRatings = ratings.filter((r) => r.id !== ratingId);
					saveRatingsToStorage(updatedRatings);
					setRatings(updatedRatings);
					message.success('Đánh giá đã được xóa');
				},
			});
		},
		[ratings],
	);

	// Mở modal phản hồi
	const handleOpenReply = useCallback(
		(rating: Rating) => {
			setSelectedRating(rating);
			replyForm.setFieldsValue({ reply: rating.reply || '' });
			setReplyModalVisible(true);
		},
		[replyForm],
	);

	// Columns cho bảng thống kê nhân viên
	const employeeColumns = useMemo(
		() => [
			{
				title: 'Nhân viên',
				dataIndex: 'name',
				key: 'name',
			},
			{
				title: 'Đánh giá TB',
				dataIndex: 'avgRating',
				key: 'avgRating',
				render: (value: number) => (
					<div>
						<Rate disabled value={value} allowHalf />
						<span style={{ marginLeft: 8 }}>{value.toFixed(1)}</span>
					</div>
				),
			},
			{
				title: 'Số đánh giá',
				dataIndex: 'reviewCount',
				key: 'reviewCount',
				render: (count: number) => <Tag color='blue'>{count}</Tag>,
			},
			{
				title: 'Thao tác',
				key: 'action',
				render: (_: unknown, record: (typeof employeeStats)[0]) => (
					<Button type='link' onClick={() => setSelectedEmployeeId(record.id)}>
						Xem chi tiết
					</Button>
				),
			},
		],
		[],
	);

	// Columns cho bảng đánh giá
	const ratingColumns = useMemo(
		() => [
			{
				title: 'Ngày đánh giá',
				dataIndex: 'createdAt',
				key: 'createdAt',
			},
			{
				title: 'Khách hàng',
				dataIndex: 'customerName',
				key: 'customerName',
			},
			{
				title: 'Nhân viên',
				dataIndex: 'employeeName',
				key: 'employeeName',
			},
			{
				title: 'Dịch vụ',
				dataIndex: 'serviceName',
				key: 'serviceName',
			},
			{
				title: 'Điểm',
				dataIndex: 'rating',
				key: 'rating',
				render: (value: number) => <Rate disabled value={value} allowHalf />,
			},
			{
				title: 'Nhận xét',
				dataIndex: 'comment',
				key: 'comment',
				ellipsis: true,
			},
			{
				title: 'Phản hồi',
				dataIndex: 'reply',
				key: 'reply',
				render: (reply: string | undefined, record: RatingWithDetails) => (
					<Space direction='vertical' size={0}>
						<span>{reply || 'Chưa phản hồi'}</span>
						<Button type='link' size='small' icon={<EditOutlined />} onClick={() => handleOpenReply(record)}>
							{reply ? 'Sửa' : 'Phản hồi'}
						</Button>
					</Space>
				),
			},
			{
				title: 'Thao tác',
				key: 'action',
				render: (_: unknown, record: RatingWithDetails) => (
					<Button type='text' danger icon={<DeleteOutlined />} onClick={() => handleDeleteRating(record.id)} />
				),
			},
		],
		[handleOpenReply, handleDeleteRating],
	);

	const selectedEmployee = useMemo(() => {
		return employees.find((e) => e.id === selectedEmployeeId);
	}, [employees, selectedEmployeeId]);

	return (
		<div style={{ padding: '24px' }}>
			<Card
				title='Đánh giá dịch vụ & nhân viên'
				extra={
					<Button
						type='primary'
						icon={<PlusOutlined />}
						onClick={() => {
							if (availableAppointments.length === 0) {
								message.warning('Chưa có lịch hẹn hoàn thành chưa đánh giá. Vui lòng hoàn thành lịch hẹn trước.');
								return;
							}
							setCreateModalVisible(true);
						}}
					>
						Tạo đánh giá
					</Button>
				}
			>
				<Table columns={employeeColumns} dataSource={employeeStats} rowKey='id' pagination={{ pageSize: 10 }} />
			</Card>

			<Card
				title='Danh sách đánh giá'
				style={{ marginTop: 16 }}
				extra={
					selectedEmployeeId && (
						<Button type='link' onClick={() => setSelectedEmployeeId(null)}>
							Xem tất cả
						</Button>
					)
				}
			>
				{selectedEmployeeId && (
					<div style={{ marginBottom: 16 }}>
						<Tag color='purple'>Lọc theo: {selectedEmployee?.name}</Tag>
					</div>
				)}
				<Table columns={ratingColumns} dataSource={filteredRatings} rowKey='id' pagination={{ pageSize: 10 }} />
			</Card>

			{/* Modal tạo đánh giá */}
			<Modal
				title='Tạo đánh giá mới'
				visible={createModalVisible}
				onCancel={() => {
					setCreateModalVisible(false);
					createForm.resetFields();
				}}
				footer={null}
				width={600}
			>
				<Form form={createForm} onFinish={handleCreateRating} layout='vertical'>
					<Form.Item
						label='Lịch hẹn'
						name='appointmentId'
						rules={[{ required: true, message: 'Vui lòng chọn lịch hẹn' }]}
					>
						<Select placeholder='Chọn lịch hẹn'>
							{availableAppointments.map((appt) => (
								<Select.Option key={appt.id} value={appt.id}>
									{appt.date} - {appt.customerName} - {appt.serviceName} (NV: {appt.employeeName})
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item
						label='Điểm đánh giá'
						name='rating'
						rules={[{ required: true, message: 'Vui lòng chọn điểm đánh giá' }]}
					>
						<Rate />
					</Form.Item>

					<Form.Item label='Nhận xét' name='comment' rules={[{ required: true, message: 'Vui lòng nhập nhận xét' }]}>
						<TextArea rows={4} placeholder='Nhập nhận xét của bạn...' />
					</Form.Item>

					<Form.Item>
						<Space>
							<Button type='primary' htmlType='submit'>
								Tạo đánh giá
							</Button>
							<Button onClick={() => setCreateModalVisible(false)}>Hủy</Button>
						</Space>
					</Form.Item>
				</Form>
			</Modal>

			{/* Modal phản hồi đánh giá */}
			<Modal
				title='Phản hồi đánh giá'
				visible={replyModalVisible}
				onCancel={() => {
					setReplyModalVisible(false);
					setSelectedRating(null);
					replyForm.resetFields();
				}}
				footer={null}
				width={600}
			>
				{selectedRating && (
					<div>
						<p>
							<strong>Đánh giá:</strong> <Rate disabled value={selectedRating.rating} /> ({selectedRating.rating}/5)
						</p>
						<p>
							<strong>Nhận xét:</strong> {selectedRating.comment}
						</p>
						<Form form={replyForm} onFinish={handleReplySubmit} layout='vertical'>
							<Form.Item
								label='Phản hồi của bạn'
								name='reply'
								rules={[{ required: true, message: 'Vui lòng nhập phản hồi' }]}
							>
								<TextArea rows={4} placeholder='Viết phản hồi cho khách hàng...' />
							</Form.Item>
							<Form.Item>
								<Space>
									<Button type='primary' htmlType='submit'>
										Gửi phản hồi
									</Button>
									<Button
										onClick={() => {
											setReplyModalVisible(false);
											setSelectedRating(null);
											replyForm.resetFields();
										}}
									>
										Hủy
									</Button>
								</Space>
							</Form.Item>
						</Form>
					</div>
				)}
			</Modal>
		</div>
	);
};

export default DanhGiaDichVuNhanVien;
