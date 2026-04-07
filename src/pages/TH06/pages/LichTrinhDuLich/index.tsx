import {
	ClockCircleOutlined,
	DeleteOutlined,
	DollarOutlined,
	EditOutlined,
	EnvironmentOutlined,
	PlusOutlined,
} from '@ant-design/icons';
import {
	Button,
	Card,
	Divider,
	Empty,
	Form,
	Input,
	InputNumber,
	List,
	message,
	Modal,
	Select,
	Space,
	Tabs,
	Tag,
	Typography,
} from 'antd';
import React, { useMemo, useState } from 'react';
import { PlanItem, TravelPlan } from '../../types';

import { useTH06 } from '../../index';

const { TabPane } = Tabs;
const { Title, Text } = Typography;
const { Option } = Select;

const LichTrinhDuLich: React.FC = () => {
	const { destinations, travelPlans, setTravelPlans } = useTH06();
	const [activeDay, setActiveDay] = useState('1');
	const [isAddModalVisible, setIsAddModalVisible] = useState(false);
	const [isPlanModalVisible, setIsPlanModalVisible] = useState(false);
	const [editingPlan, setEditingPlan] = useState<TravelPlan | null>(null);
	const [selectedPlanId, setSelectedPlanId] = useState<string>(travelPlans[0]?.id || '');
	const [form] = Form.useForm();

	const currentPlan = travelPlans.find((plan) => plan.id === selectedPlanId) || travelPlans[0];

	const handleCreatePlan = () => {
		setEditingPlan(null);
		form.resetFields();
		setIsPlanModalVisible(true);
	};

	const handleEditPlan = () => {
		if (currentPlan) {
			setEditingPlan(currentPlan);
			form.setFieldsValue({
				name: currentPlan.name,
				startDate: currentPlan.startDate,
				budgetLimit: currentPlan.budgetLimit / 1000000, // Convert to millions for display
			});
			setIsPlanModalVisible(true);
		}
	};

	const handleDeletePlan = (planId: string) => {
		if (travelPlans.length <= 1) {
			message.error('Không thể xóa kế hoạch cuối cùng');
			return;
		}
		setTravelPlans((prev) => prev.filter((plan) => plan.id !== planId));
		if (selectedPlanId === planId) {
			setSelectedPlanId(travelPlans.find((plan) => plan.id !== planId)?.id || '');
		}
		message.success('Đã xóa kế hoạch du lịch');
	};

	const handlePlanModalOk = () => {
		form.validateFields().then((values) => {
			const planData = {
				...values,
				budgetLimit: values.budgetLimit * 1000000, // Convert back to VND
			};

			if (editingPlan) {
				// Update existing plan
				setTravelPlans((prev) => prev.map((plan) => (plan.id === editingPlan.id ? { ...plan, ...planData } : plan)));
				message.success('Đã cập nhật kế hoạch du lịch');
			} else {
				// Create new plan
				const newPlan: TravelPlan = {
					...planData,
					id: Date.now().toString(),
					items: [],
				};
				setTravelPlans((prev) => [...prev, newPlan]);
				setSelectedPlanId(newPlan.id);
				message.success('Đã tạo kế hoạch du lịch mới');
			}
			setIsPlanModalVisible(false);
		});
	};

	const handleAddItem = (destinationId: string) => {
		if (!currentPlan) return;

		const newItem: PlanItem = {
			id: Date.now().toString(),
			destinationId,
			day: parseInt(activeDay),
			startTime: '08:00',
			duration: 4,
			order: currentPlan.items.filter((item) => item.day === parseInt(activeDay)).length + 1,
		};

		setTravelPlans((prev) =>
			prev.map((plan) => (plan.id === currentPlan.id ? { ...plan, items: [...plan.items, newItem] } : plan)),
		);
		setIsAddModalVisible(false);
		message.success('Đã thêm vào lịch trình');
	};

	const handleRemoveItem = (itemId: string) => {
		if (!currentPlan) return;

		setTravelPlans((prev) =>
			prev.map((plan) =>
				plan.id === currentPlan.id ? { ...plan, items: plan.items.filter((item) => item.id !== itemId) } : plan,
			),
		);
		message.success('Đã xóa khỏi lịch trình');
	};

	const dayItems = useMemo(() => {
		const items = currentPlan.items.filter((item) => item.day === parseInt(activeDay));
		return items
			.map((item) => {
				const dest = destinations.find((d) => d.id === item.destinationId);
				return { ...item, destination: dest };
			})
			.filter((item) => item.destination);
	}, [currentPlan, activeDay, destinations]);

	const calculateDayBudget = (day: number) => {
		return currentPlan.items
			.filter((item) => item.day === day)
			.reduce((total, item) => {
				const dest = destinations.find((d) => d.id === item.destinationId);
				if (!dest) return total;
				return total + dest.costs.dining + dest.costs.accommodation + dest.costs.transport + dest.costs.other;
			}, 0);
	};

	const calculateDayTime = (day: number) => {
		return currentPlan.items
			.filter((item) => item.day === day)
			.reduce((total, item) => {
				const dest = destinations.find((d) => d.id === item.destinationId);
				return total + (dest?.visitTime || 0);
			}, 0);
	};

	const totalBudget = useMemo(() => {
		return currentPlan.items.reduce((total, item) => {
			const dest = destinations.find((d) => d.id === item.destinationId);
			if (!dest) return total;
			return total + dest.costs.dining + dest.costs.accommodation + dest.costs.transport + dest.costs.other;
		}, 0);
	}, [currentPlan, destinations]);

	return (
		<div style={{ maxWidth: 1000, margin: '0 auto', padding: '20px' }}>
			{/* Plan Selection and Management */}
			<div style={{ marginBottom: 24 }}>
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
					<Title level={3}>Quản lý lịch trình du lịch</Title>
					<Space>
						<Button type='primary' icon={<PlusOutlined />} onClick={handleCreatePlan}>
							Tạo kế hoạch mới
						</Button>
						<Button icon={<EditOutlined />} onClick={handleEditPlan}>
							Sửa kế hoạch
						</Button>
					</Space>
				</div>

				<Card size='small' style={{ marginBottom: 16 }}>
					<Space>
						<Text strong>Chọn kế hoạch:</Text>
						<Select value={selectedPlanId} onChange={setSelectedPlanId} style={{ minWidth: 200 }}>
							{travelPlans.map((plan) => (
								<Option key={plan.id} value={plan.id}>
									{plan.name}
								</Option>
							))}
						</Select>
						{travelPlans.length > 1 && (
							<Button type='text' danger icon={<DeleteOutlined />} onClick={() => handleDeletePlan(selectedPlanId)}>
								Xóa kế hoạch
							</Button>
						)}
					</Space>
				</Card>
			</div>

			{/* Current Plan Display */}
			<div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
				<div>
					<Title level={2}>{currentPlan.name}</Title>
					<Text type='secondary'>Bắt đầu từ: {currentPlan.startDate}</Text>
				</div>
				<Card
					size='small'
					style={{ textAlign: 'right', background: totalBudget > currentPlan.budgetLimit ? '#fff2f0' : '#f6ffed' }}
				>
					<Text type='secondary'>Tổng ngân sách dự kiến:</Text>
					<div
						style={{
							fontSize: 20,
							fontWeight: 'bold',
							color: totalBudget > currentPlan.budgetLimit ? '#ff4d4f' : '#52c41a',
						}}
					>
						{(totalBudget / 1000000).toFixed(2)} tr / {(currentPlan.budgetLimit / 1000000).toFixed(1)} tr VNĐ
					</div>
				</Card>
			</div>

			<Tabs activeKey={activeDay} onChange={setActiveDay} type='card'>
				{[1, 2, 3, 4, 5].map((day) => (
					<TabPane tab={`Ngày ${day}`} key={day.toString()}>
						<div style={{ background: '#fff', padding: 20, borderRadius: 8 }}>
							<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
								<Space>
									<Tag icon={<DollarOutlined />} color='gold'>
										Chi phí: {(calculateDayBudget(day) / 1000).toFixed(0)}k VNĐ
									</Tag>
									<Tag icon={<ClockCircleOutlined />} color='blue'>
										Thời gian: {calculateDayTime(day)} giờ
									</Tag>
								</Space>
								<Button type='primary' icon={<PlusOutlined />} onClick={() => setIsAddModalVisible(true)}>
									Thêm điểm đến
								</Button>
							</div>

							{dayItems.length > 0 ? (
								<List
									itemLayout='horizontal'
									dataSource={dayItems}
									renderItem={(item, index) => (
										<List.Item
											actions={[
												<Button type='text' danger icon={<DeleteOutlined />} onClick={() => handleRemoveItem(item.id)}>
													Xóa
												</Button>,
											]}
										>
											<List.Item.Meta
												avatar={
													<div
														style={{
															width: 60,
															height: 60,
															borderRadius: 8,
															background: '#eee',
															display: 'flex',
															alignItems: 'center',
															justifyContent: 'center',
															fontWeight: 'bold',
															color: '#888',
														}}
													>
														{index + 1}
													</div>
												}
												title={
													<Title level={5} style={{ margin: 0 }}>
														{item.destination?.name}
													</Title>
												}
												description={
													<Space split={<Divider type='vertical' />}>
														<Space>
															<EnvironmentOutlined /> {item.destination?.location}
														</Space>
														<Space>
															<ClockCircleOutlined /> {item.destination?.visitTime}h
														</Space>
														<Space>
															<DollarOutlined />{' '}
															{(
																((item.destination?.costs.dining || 0) + (item.destination?.costs.accommodation || 0)) /
																1000
															).toFixed(0)}
															k
														</Space>
													</Space>
												}
											/>
										</List.Item>
									)}
								/>
							) : (
								<Empty description='Chưa có điểm đến nào cho ngày này' />
							)}
						</div>
					</TabPane>
				))}
			</Tabs>

			{/* Add Destination Modal */}
			<Modal
				title='Chọn điểm đến'
				visible={isAddModalVisible}
				onCancel={() => setIsAddModalVisible(false)}
				footer={null}
				width={600}
			>
				<List
					dataSource={destinations}
					renderItem={(dest) => (
						<List.Item
							actions={[
								<Button type='primary' size='small' onClick={() => handleAddItem(dest.id)}>
									Chọn
								</Button>,
							]}
						>
							<List.Item.Meta
								avatar={<img src={dest.image} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />}
								title={dest.name}
								description={dest.location}
							/>
						</List.Item>
					)}
				/>
			</Modal>

			{/* Plan Management Modal */}
			<Modal
				title={editingPlan ? 'Sửa kế hoạch du lịch' : 'Tạo kế hoạch du lịch mới'}
				visible={isPlanModalVisible}
				onOk={handlePlanModalOk}
				onCancel={() => setIsPlanModalVisible(false)}
				width={500}
			>
				<Form form={form} layout='vertical'>
					<Form.Item
						name='name'
						label='Tên kế hoạch'
						rules={[{ required: true, message: 'Vui lòng nhập tên kế hoạch' }]}
					>
						<Input placeholder='Ví dụ: Chuyến du lịch mùa hè 2024' />
					</Form.Item>

					<Form.Item
						name='startDate'
						label='Ngày bắt đầu'
						rules={[{ required: true, message: 'Vui lòng chọn ngày bắt đầu' }]}
					>
						<Input type='date' />
					</Form.Item>

					<Form.Item
						name='budgetLimit'
						label='Ngân sách tối đa (triệu VNĐ)'
						rules={[{ required: true, message: 'Vui lòng nhập ngân sách' }]}
					>
						<InputNumber min={1} placeholder='Ví dụ: 15 (cho 15 triệu VNĐ)' style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default LichTrinhDuLich;
