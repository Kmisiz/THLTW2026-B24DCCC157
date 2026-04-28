import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, DatePicker, Form, Input, Modal, Popconfirm, Space, Table, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { IHealthMetric } from '../../types';
import { addHealthMetric, deleteHealthMetric, getHealthMetrics, updateHealthMetric } from '../../utils/storage';
import './style.less';
import './style.less';

const { Title } = Typography;

const getBmiCategoryColor = (category: string) => {
	switch (category) {
		case 'Thiếu cân':
			return 'blue';
		case 'Bình thường':
			return 'green';
		case 'Thừa cân':
			return 'gold';
		case 'Béo phì':
			return 'red';
		default:
			return 'default';
	}
};

const NhatKyChiSoSucKhoe: React.FC<any> = () => {
	const [metrics, setMetrics] = useState<IHealthMetric[]>([]);
	const [filteredMetrics, setFilteredMetrics] = useState<IHealthMetric[]>([]);
	const [searchText, setSearchText] = useState('');
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingMetric, setEditingMetric] = useState<IHealthMetric | null>(null);
	const [form] = Form.useForm();

	useEffect(() => {
		loadData();
	}, []);

	const loadData = () => {
		const data = getHealthMetrics();
		const sorted = data.sort((a: any, b: any) => dayjs(b.date).unix() - dayjs(a.date).unix());
		setMetrics(sorted);
		setFilteredMetrics(sorted);
	};

	useEffect(() => {
		let result = [...metrics];
		if (searchText) {
			result = result.filter((m) => dayjs(m.date).format('DD/MM/YYYY').includes(searchText));
		}
		setFilteredMetrics(result);
	}, [metrics, searchText]);

	const calculateBmi = (weight: number, height: number) => {
		const heightM = height / 100;
		return Math.round((weight / (heightM * heightM)) * 10) / 10;
	};

	const getBmiCategory = (bmi: number) => {
		if (bmi < 18.5) return 'Thiếu cân';
		if (bmi < 25) return 'Bình thường';
		if (bmi < 30) return 'Thừa cân';
		return 'Béo phì';
	};

	const handleAdd = () => {
		setEditingMetric(null);
		form.resetFields();
		form.setFieldsValue({
			date: dayjs(),
		});
		setIsModalOpen(true);
	};

	const handleEdit = (record: IHealthMetric) => {
		setEditingMetric(record);
		form.setFieldsValue({
			...record,
			date: dayjs(record.date),
		});
		setIsModalOpen(true);
	};

	const handleDelete = (id: string) => {
		deleteHealthMetric(id);
		loadData();
	};

	const handleSubmit = async () => {
		try {
			const values = await form.validateFields();
			const bmi = calculateBmi(values.weight, values.height);
			const bmiCategory = getBmiCategory(bmi);
			const metricData = {
				...values,
				date: values.date.format('YYYY-MM-DD'),
				bmi,
				bmiCategory,
			};
			if (editingMetric) {
				updateHealthMetric(editingMetric.id, metricData);
			} else {
				addHealthMetric(metricData);
			}
			setIsModalOpen(false);
			loadData();
		} catch (error) {
			console.error(error);
		}
	};

	const columns = [
		{
			title: 'Ngày',
			dataIndex: 'date',
			key: 'date',
			render: (date: string) => dayjs(date).format('DD/MM/YYYY'),
		},
		{
			title: 'Cân nặng (kg)',
			dataIndex: 'weight',
			key: 'weight',
		},
		{
			title: 'Chiều cao (cm)',
			dataIndex: 'height',
			key: 'height',
		},
		{
			title: 'BMI',
			dataIndex: 'bmi',
			key: 'bmi',
			render: (bmi: number, record: IHealthMetric) => (
				<Space>
					<span>{bmi}</span>
					<Tag color={getBmiCategoryColor(record.bmiCategory)}>{record.bmiCategory}</Tag>
				</Space>
			),
		},
		{
			title: 'Nhịp tim (bpm)',
			dataIndex: 'heartRate',
			key: 'heartRate',
		},
		{
			title: 'Giờ ngủ',
			dataIndex: 'sleepHours',
			key: 'sleepHours',
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, record: IHealthMetric) => (
				<Space>
					<Button type='text' icon={<EditOutlined />} onClick={() => handleEdit(record)} />
					<Popconfirm title='Xóa chỉ số?' onConfirm={() => handleDelete(record.id)}>
						<Button type='text' danger icon={<DeleteOutlined />} />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div className='health-metrics-container'>
			<Title level={2} style={{ marginBottom: 24 }}>
				Nhật ký chỉ số sức khỏe
			</Title>

			<Card className='filter-card'>
				<Space wrap>
					<Input
						placeholder='Tìm kiếm theo ngày...'
						prefix={<SearchOutlined />}
						value={searchText}
						onChange={(e) => setSearchText(e.target.value)}
						style={{ width: 200 }}
						allowClear
					/>
					<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
						Thêm chỉ số
					</Button>
				</Space>
			</Card>

			<Card>
				<Table dataSource={filteredMetrics} columns={columns} rowKey='id' pagination={{ pageSize: 10 }} />
			</Card>

			<Modal
				title={editingMetric ? 'Sửa chỉ số' : 'Thêm chỉ số mới'}
				visible={isModalOpen}
				onOk={handleSubmit}
				onCancel={() => setIsModalOpen(false)}
				okText='Lưu'
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='date' label='Ngày' rules={[{ required: true }]}>
						<DatePicker style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='weight' label='Cân nặng (kg)' rules={[{ required: true }]}>
						<Input type='number' />
					</Form.Item>
					<Form.Item name='height' label='Chiều cao (cm)' rules={[{ required: true }]}>
						<Input type='number' />
					</Form.Item>
					<Form.Item name='heartRate' label='Nhịp tim lúc nghỉ (bpm)' rules={[{ required: true }]}>
						<Input type='number' />
					</Form.Item>
					<Form.Item name='sleepHours' label='Giờ ngủ' rules={[{ required: true }]}>
						<Input type='number' step='0.5' />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default NhatKyChiSoSucKhoe;
