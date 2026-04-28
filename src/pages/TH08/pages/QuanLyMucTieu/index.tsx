import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import {
	Button,
	Card,
	DatePicker,
	Drawer,
	Form,
	Input,
	InputNumber,
	Popconfirm,
	Progress,
	Segmented,
	Select,
	Space,
	Typography,
} from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import type { IGoal, GoalType } from '../../types';
import { addGoal, deleteGoal, getGoals, updateGoal } from '../../utils/storage';
import './style.less';

const { Title } = Typography;
const { Option } = Select;
const { Text } = Typography;

const goalTypes: GoalType[] = ['Giảm cân', 'Tăng cơ', 'Cải thiện sức bền', 'Khác'];
const goalStatuses = ['Đang thực hiện', 'Đã đạt', 'Đã hủy'] as const;

const QuanLyMucTieu: React.FC<any> = () => {
	const [goals, setGoals] = useState<IGoal[]>([]);
	const [filteredGoals, setFilteredGoals] = useState<IGoal[]>([]);
	const [statusFilter, setStatusFilter] = useState<string>('Tất cả');
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const [editingGoal, setEditingGoal] = useState<IGoal | null>(null);
	const [form] = Form.useForm();

	const loadData = () => {
		const data = getGoals();
		setGoals(data);
		setFilteredGoals(data);
	};
	useEffect(() => {
		loadData();
	}, []);

	useEffect(() => {
		if (statusFilter === 'Tất cả') {
			setFilteredGoals(goals);
		} else {
			setFilteredGoals(goals.filter((g) => g.status === statusFilter));
		}
	}, [goals, statusFilter]);

	const handleAdd = () => {
		setEditingGoal(null);
		form.resetFields();
		setIsDrawerOpen(true);
	};

	const handleEdit = (record: IGoal) => {
		setEditingGoal(record);
		form.setFieldsValue({
			...record,
			deadline: record.deadline ? dayjs(record.deadline) : null,
		});
		setIsDrawerOpen(true);
	};

	const handleDelete = (id: string) => {
		deleteGoal(id);
		loadData();
	};

	const handleSubmit = async () => {
		try {
			const values = await form.validateFields();
			const goalData = {
				...values,
				deadline: values.deadline ? values.deadline.format('YYYY-MM-DD') : null,
			};
			if (editingGoal) {
				updateGoal(editingGoal.id, goalData);
			} else {
				addGoal(goalData);
			}
			setIsDrawerOpen(false);
			loadData();
		} catch (error) {
			console.error(error);
		}
	};

	const handleUpdateCurrentValue = (id: string, newValue: number) => {
		updateGoal(id, { currentValue: newValue });
		loadData();
	};

	const getProgressPercent = (goal: IGoal) => {
		return Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
	};

	return (
		<div className='goals-container'>
			<Title level={2} style={{ marginBottom: 24 }}>
				Quản lý mục tiêu
			</Title>

			<Space style={{ marginBottom: 16 }}>
				<Segmented
					options={['Tất cả', 'Đang thực hiện', 'Đã đạt', 'Đã hủy']}
					value={statusFilter}
					onChange={(value) => setStatusFilter(value as string)}
				/>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
					Thêm mục tiêu
				</Button>
			</Space>

			<div className='goals-grid'>
				{filteredGoals.map((goal) => (
					<Card key={goal.id} className='goal-card'>
						<div className='goal-header'>
							<Title level={4} style={{ margin: 0 }}>
								{goal.name}
							</Title>
							<Button type='text' icon={<EditOutlined />} onClick={() => handleEdit(goal)} />
						</div>
						<div className='goal-type'>
							<Text type='secondary'>Loại: {goal.type}</Text>
						</div>
						<div className='goal-progress'>
							<Progress
								percent={getProgressPercent(goal)}
								status={goal.status === 'Đã đạt' ? 'success' : goal.status === 'Đã hủy' ? 'exception' : 'active'}
								strokeColor='#1890ff'
							/>
						</div>
						<div className='goal-values'>
							<Space>
								<Text>Hiện tại:</Text>
								<InputNumber
									value={goal.currentValue}
									onChange={(value) => handleUpdateCurrentValue(goal.id, value || 0)}
									style={{ width: 80 }}
									min={0}
								/>
								<Text> / </Text>
								<Text strong>{goal.targetValue}</Text>
							</Space>
						</div>
						{goal.deadline && (
							<div className='goal-deadline'>
								<Text type='secondary'>Hạn: {dayjs(goal.deadline).format('DD/MM/YYYY')}</Text>
							</div>
						)}
						<div className='goal-status'>
							<Text type='secondary'>Trạng thái:</Text>
							<Text type={goal.status === 'Đã đạt' ? 'success' : undefined}>{goal.status}</Text>
						</div>
						<Popconfirm title='Xóa mục tiêu?' onConfirm={() => handleDelete(goal.id)}>
							<Button type='link' danger>
								Xóa
							</Button>
						</Popconfirm>
					</Card>
				))}
			</div>

			<Drawer
				title={editingGoal ? 'Sửa mục tiêu' : 'Thêm mục tiêu mới'}
				width={400}
				visible={isDrawerOpen}
				onClose={() => setIsDrawerOpen(false)}
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='name' label='Tên mục tiêu' rules={[{ required: true }]}>
						<Input />
					</Form.Item>
					<Form.Item name='type' label='Loại' rules={[{ required: true }]}>
						<Select>
							{goalTypes.map((type) => (
								<Option key={type} value={type}>
									{type}
								</Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='targetValue' label='Giá trị mục tiêu' rules={[{ required: true }]}>
						<InputNumber style={{ width: '100%' }} min={0} />
					</Form.Item>
					<Form.Item name='currentValue' label='Giá trị hiện tại'>
						<InputNumber style={{ width: '100%' }} min={0} />
					</Form.Item>
					<Form.Item name='deadline' label='Deadline'>
						<DatePicker style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='status' label='Trạng thái' rules={[{ required: true }]}>
						<Select>
							{goalStatuses.map((status) => (
								<Option key={status} value={status}>
									{status}
								</Option>
							))}
						</Select>
					</Form.Item>
					<Button type='primary' htmlType='submit' onClick={handleSubmit}>
						Lưu
					</Button>
				</Form>
			</Drawer>
		</div>
	);
};

export default QuanLyMucTieu;
