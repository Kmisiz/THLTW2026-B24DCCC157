import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, InputNumber, Modal, Popconfirm, Row, Select, Tag, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import type { Difficulty, IExercise, MuscleGroup } from '../../types';
import { addExercise, deleteExercise, getExercises, updateExercise } from '../../utils/storage';
import './style.less';

const { Title, Text } = Typography;
const { Option } = Select;

const muscleGroups: MuscleGroup[] = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'];
const difficulties: Difficulty[] = ['Dễ', 'Trung bình', 'Khó'];

const getDifficultyColor = (difficulty: string) => {
	switch (difficulty) {
		case 'Dễ':
			return 'green';
		case 'Trung bình':
			return 'orange';
		case 'Khó':
			return 'red';
		default:
			return 'default';
	}
};

const ThuVienBaiTap: React.FC<any> = () => {
	const [exercises, setExercises] = useState<IExercise[]>([]);
	const [filteredExercises, setFilteredExercises] = useState<IExercise[]>([]);
	const [searchText, setSearchText] = useState('');
	const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<string | null>(null);
	const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
	const [editingExercise, setEditingExercise] = useState<IExercise | null>(null);
	const [selectedExercise, setSelectedExercise] = useState<IExercise | null>(null);
	const [form] = Form.useForm();
	const loadData = () => {
		const data = getExercises();
		setExercises(data);
		setFilteredExercises(data);
	};
	useEffect(() => {
		loadData();
	}, []);
	useEffect(() => {
		let result = [...exercises];
		if (searchText) {
			result = result.filter((e) => e.name.toLowerCase().includes(searchText.toLowerCase()));
		}
		if (selectedMuscleGroup) {
			result = result.filter((e) => e.muscleGroup === selectedMuscleGroup);
		}
		if (selectedDifficulty) {
			result = result.filter((e) => e.difficulty === selectedDifficulty);
		}
		setFilteredExercises(result);
	}, [exercises, searchText, selectedMuscleGroup, selectedDifficulty]);

	const handleAdd = () => {
		setEditingExercise(null);
		form.resetFields();
		setIsModalOpen(true);
	};

	const handleEdit = (record: IExercise) => {
		setEditingExercise(record);
		form.setFieldsValue(record);
		setIsModalOpen(true);
	};

	const handleDelete = (id: string) => {
		deleteExercise(id);
		loadData();
	};

	const handleSubmit = async () => {
		try {
			const values = await form.validateFields();
			if (editingExercise) {
				updateExercise(editingExercise.id, values);
			} else {
				addExercise(values);
			}
			setIsModalOpen(false);
			loadData();
		} catch (error) {
			console.error(error);
		}
	};

	const handleViewDetail = (exercise: IExercise) => {
		setSelectedExercise(exercise);
		setIsDetailModalOpen(true);
	};

	return (
		<div className='exercise-library-container'>
			<Title level={2} style={{ marginBottom: 24 }}>
				Thư viện bài tập
			</Title>

			<Card className='filter-card'>
				<Row gutter={16}>
					<Col xs={24} sm={8}>
						<Input
							placeholder='Tìm kiếm bài tập...'
							prefix={<SearchOutlined />}
							value={searchText}
							onChange={(e) => setSearchText(e.target.value)}
							allowClear
						/>
					</Col>
					<Col xs={24} sm={8}>
						<Select
							placeholder='Nhóm cơ'
							value={selectedMuscleGroup}
							onChange={setSelectedMuscleGroup}
							style={{ width: '100%' }}
							allowClear
						>
							{muscleGroups.map((group) => (
								<Option key={group} value={group}>
									{group}
								</Option>
							))}
						</Select>
					</Col>
					<Col xs={24} sm={8}>
						<Select
							placeholder='Mức độ khó'
							value={selectedDifficulty}
							onChange={setSelectedDifficulty}
							style={{ width: '100%' }}
							allowClear
						>
							{difficulties.map((diff) => (
								<Option key={diff} value={diff}>
									{diff}
								</Option>
							))}
						</Select>
					</Col>
				</Row>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd} style={{ marginTop: 16 }}>
					Thêm bài tập
				</Button>
			</Card>

			<Row gutter={[16, 16]}>
				{filteredExercises.map((exercise) => (
					<Col xs={24} sm={12} lg={8} key={exercise.id}>
						<Card className='exercise-card' hoverable onClick={() => handleViewDetail(exercise)}>
							<div className='exercise-name'>
								<Title level={5} style={{ margin: 0 }}>
									{exercise.name}
								</Title>
							</div>
							<div className='exercise-muscle-group'>
								<Text type='secondary'>{exercise.muscleGroup}</Text>
							</div>
							<div className='exercise-difficulty'>
								<Tag color={getDifficultyColor(exercise.difficulty)}>{exercise.difficulty}</Tag>
							</div>
							<div className='exercise-description'>
								<Text type='secondary'>{exercise.description}</Text>
							</div>
							<div className='exercise-calories'>
								<Text>{exercise.caloriesPerHour} calo/giờ</Text>
							</div>
							<div className='exercise-actions'>
								<Button
									type='text'
									icon={<EditOutlined />}
									onClick={(e) => {
										e.stopPropagation();
										handleEdit(exercise);
									}}
								/>
								<Popconfirm title='Xóa bài tập?' onConfirm={() => handleDelete(exercise.id)}>
									<Button type='text' danger icon={<DeleteOutlined />} onClick={(e) => e.stopPropagation()} />
								</Popconfirm>
							</div>
						</Card>
					</Col>
				))}
			</Row>

			<Modal
				title={editingExercise ? 'Sửa bài tập' : 'Thêm bài tập mới'}
				visible={isModalOpen}
				onOk={handleSubmit}
				onCancel={() => setIsModalOpen(false)}
				okText='Lưu'
				width={600}
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='name' label='Tên bài tập' rules={[{ required: true }]}>
						<Input />
					</Form.Item>
					<Form.Item name='muscleGroup' label='Nhóm cơ' rules={[{ required: true }]}>
						<Select>
							{muscleGroups.map((group) => (
								<Option key={group} value={group}>
									{group}
								</Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='difficulty' label='Mức độ khó' rules={[{ required: true }]}>
						<Select>
							{difficulties.map((diff) => (
								<Option key={diff} value={diff}>
									{diff}
								</Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='description' label='Mô tả ngắn'>
						<Input.TextArea rows={2} />
					</Form.Item>
					<Form.Item name='instructions' label='Hướng dẫn thực hiện'>
						<Input.TextArea rows={4} />
					</Form.Item>
					<Form.Item name='caloriesPerHour' label='Calo đốt/giờ' rules={[{ required: true }]}>
						<InputNumber style={{ width: '100%' }} min={0} />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title={selectedExercise?.name}
				visible={isDetailModalOpen}
				onOk={() => setIsDetailModalOpen(false)}
				onCancel={() => setIsDetailModalOpen(false)}
				okText='Đóng'
				width={600}
			>
				{selectedExercise && (
					<div className='exercise-detail'>
						<div className='detail-item'>
							<Text strong>Nhóm cơ:</Text> {selectedExercise.muscleGroup}
						</div>
						<div className='detail-item'>
							<Text strong>Mức độ:</Text>{' '}
							<Tag color={getDifficultyColor(selectedExercise.difficulty)}>{selectedExercise.difficulty}</Tag>
						</div>
						<div className='detail-item'>
							<Text strong>Calo/giờ:</Text> {selectedExercise.caloriesPerHour}
						</div>
						<div className='detail-item'>
							<Text strong>Mô tả:</Text>
							<p>{selectedExercise.description}</p>
						</div>
						<div className='detail-item'>
							<Text strong>Hướng dẫn thực hiện:</Text>
							<pre style={{ whiteSpace: 'pre-wrap', background: '#f5f5f5', padding: 12, borderRadius: 4 }}>
								{selectedExercise.instructions}
							</pre>
						</div>
					</div>
				)}
			</Modal>
		</div>
	);
};

export default ThuVienBaiTap;
