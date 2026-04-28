import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, DatePicker, Form, Input, Modal, Popconfirm, Select, Space, Table, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import type { IWorkout, WorkoutType } from '../../types';
import { addWorkout, deleteWorkout, getWorkouts, updateWorkout } from '../../utils/storage';
import './style.less';

const { RangePicker } = DatePicker;
const { Title } = Typography;
const { Option } = Select;

const workoutTypes: WorkoutType[] = ['Cardio', 'Strength', 'Yoga', 'HIIT', 'Other'];
const workoutStatuses = ['Hoàn thành', 'Bỏ lỡ'] as const;

const NhatKyTapLuyen: React.FC<any> = () => {
	const [workouts, setWorkouts] = useState<IWorkout[]>([]);
	const [filteredWorkouts, setFilteredWorkouts] = useState<IWorkout[]>([]);
	const [searchText, setSearchText] = useState('');
	const [selectedType, setSelectedType] = useState<string | null>(null);
	const [dateRange, setDateRange] = useState<any>(null);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingWorkout, setEditingWorkout] = useState<IWorkout | null>(null);
	const [form] = Form.useForm();
	const loadData = () => {
		const data = getWorkouts();
		setWorkouts(data);
		setFilteredWorkouts(data);
	};
	useEffect(() => {
		loadData();
	}, []);
	useEffect(() => {
		let result = [...workouts];
		if (searchText) {
			result = result.filter((w) => w.exerciseType.toLowerCase().includes(searchText.toLowerCase()));
		}
		if (selectedType) {
			result = result.filter((w) => w.exerciseType === selectedType);
		}
		if (dateRange && dateRange[0] && dateRange[1]) {
			result = result.filter((w) => {
				const date = dayjs(w.date);
				return date.isAfter(dateRange[0].subtract(1, 'day')) && date.isBefore(dateRange[1].add(1, 'day'));
			});
		}
		setFilteredWorkouts(result);
	}, [workouts, searchText, selectedType, dateRange]);

	const handleAdd = () => {
		setEditingWorkout(null);
		form.resetFields();
		form.setFieldsValue({
			date: dayjs(),
			status: 'Hoàn thành',
		});
		setIsModalOpen(true);
	};

	const handleEdit = (record: IWorkout) => {
		setEditingWorkout(record);
		form.setFieldsValue({
			...record,
			date: dayjs(record.date),
		});
		setIsModalOpen(true);
	};

	const handleDelete = (id: string) => {
		deleteWorkout(id);
		loadData();
	};

	const handleSubmit = async () => {
		try {
			const values = await form.validateFields();
			const workoutData = {
				...values,
				date: values.date.format('YYYY-MM-DD'),
			};
			if (editingWorkout) {
				updateWorkout(editingWorkout.id, workoutData);
			} else {
				addWorkout(workoutData);
			}
			setIsModalOpen(false);
			loadData();
		} catch (error) {
			console.error(error);
		}
	};

	const getStatusColor = (status: string) => {
		return status === 'Hoàn thành' ? 'green' : 'red';
	};

	const columns = [
		{
			title: 'Ngày',
			dataIndex: 'date',
			key: 'date',
			render: (date: string) => dayjs(date).format('DD/MM/YYYY'),
		},
		{
			title: 'Loại bài tập',
			dataIndex: 'exerciseType',
			key: 'exerciseType',
		},
		{
			title: 'Thời lượng (phút)',
			dataIndex: 'duration',
			key: 'duration',
		},
		{
			title: 'Calo',
			dataIndex: 'calories',
			key: 'calories',
		},
		{
			title: 'Ghi chú',
			dataIndex: 'note',
			key: 'note',
			ellipsis: true,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: string) => <Tag color={getStatusColor(status)}>{status}</Tag>,
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, record: IWorkout) => (
				<Space>
					<Button type='text' icon={<EditOutlined />} onClick={() => handleEdit(record)} />
					<Popconfirm title='Xóa buổi tập?' onConfirm={() => handleDelete(record.id)}>
						<Button type='text' danger icon={<DeleteOutlined />} />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div className='workout-log-container'>
			<Title level={2} style={{ marginBottom: 24 }}>
				Nhật ký tập luyện
			</Title>

			<Card className='filter-card'>
				<Space wrap>
					<Input
						placeholder='Tìm kiếm bài tập...'
						prefix={<SearchOutlined />}
						value={searchText}
						onChange={(e) => setSearchText(e.target.value)}
						style={{ width: 200 }}
						allowClear
					/>
					<Select
						placeholder='Loại bài tập'
						value={selectedType}
						onChange={setSelectedType}
						style={{ width: 150 }}
						allowClear
					>
						{workoutTypes.map((type) => (
							<Option key={type} value={type}>
								{type}
							</Option>
						))}
					</Select>
					<RangePicker onChange={(dates: any) => setDateRange(dates)} />
					<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
						Thêm buổi tập
					</Button>
				</Space>
			</Card>

			<Card>
				<Table dataSource={filteredWorkouts} columns={columns} rowKey='id' pagination={{ pageSize: 10 }} />
			</Card>

			<Modal
				title={editingWorkout ? 'Sửa buổi tập' : 'Thêm buổi tập mới'}
				visible={isModalOpen}
				onOk={handleSubmit}
				onCancel={() => setIsModalOpen(false)}
				okText='Lưu'
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='date' label='Ngày tập' rules={[{ required: true }]}>
						<DatePicker style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='exerciseType' label='Loại bài tập' rules={[{ required: true }]}>
						<Select>
							{workoutTypes.map((type) => (
								<Option key={type} value={type}>
									{type}
								</Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='duration' label='Thời lượng (phút)' rules={[{ required: true }]}>
						<Input type='number' />
					</Form.Item>
					<Form.Item name='calories' label='Calo' rules={[{ required: true }]}>
						<Input type='number' />
					</Form.Item>
					<Form.Item name='note' label='Ghi chú'>
						<Input.TextArea rows={3} />
					</Form.Item>
					<Form.Item name='status' label='Trạng thái' rules={[{ required: true }]}>
						<Select>
							{workoutStatuses.map((status) => (
								<Option key={status} value={status}>
									{status}
								</Option>
							))}
						</Select>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default NhatKyTapLuyen;
