import { DeleteOutlined, EditOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons';
import {
	Button,
	Col,
	Form,
	Input,
	InputNumber,
	message,
	Modal,
	Popconfirm,
	Rate,
	Row,
	Select,
	Space,
	Table,
	Tag,
	Upload,
} from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';
import React, { useEffect, useState } from 'react';
import { useTH06 } from '../../index';
import { Destination, DestinationType } from '../../types';

const { Option } = Select;

const QuanLyDiemDen: React.FC = () => {
	const { destinations, setDestinations } = useTH06();
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingDestination, setEditingDestination] = useState<Destination | null>(null);
	const [fileList, setFileList] = useState<UploadFile[]>([]);
	const [form] = Form.useForm();

	useEffect(() => {
		if (editingDestination) {
			setFileList([
				{
					uid: '-1',
					name: 'image.png',
					status: 'done',
					url: editingDestination.image,
				},
			]);
		} else {
			setFileList([]);
		}
	}, [editingDestination]);

	const handleAdd = () => {
		setEditingDestination(null);
		form.resetFields();
		setIsModalVisible(true);
	};

	const handleEdit = (record: Destination) => {
		setEditingDestination(record);
		form.setFieldsValue(record);
		setIsModalVisible(true);
	};

	const handleDelete = (id: string) => {
		setDestinations((prev) => prev.filter((d) => d.id !== id));
		message.success('Xóa điểm đến thành công');
	};

	const handleModalOk = () => {
		form.validateFields().then((values) => {
			// Get image from fileList if uploaded, otherwise use form value or existing
			let imageUrl = editingDestination?.image || '';
			if (fileList.length > 0) {
				imageUrl =
					fileList[0].url ||
					fileList[0].thumbUrl ||
					(fileList[0].originFileObj ? URL.createObjectURL(fileList[0].originFileObj as File) : '');
			}

			const destinationData = {
				...values,
				image: imageUrl,
			};

			if (editingDestination) {
				setDestinations((prev) => prev.map((d) => (d.id === editingDestination.id ? { ...d, ...destinationData } : d)));
				message.success('Cập nhật điểm đến thành công');
			} else {
				const newDestination: Destination = {
					...destinationData,
					id: Date.now().toString(),
					createdAt: new Date().toISOString(),
				};
				setDestinations((prev) => [...prev, newDestination]);
				message.success('Thêm điểm đến thành công');
			}
			setIsModalVisible(false);
		});
	};

	const uploadProps = {
		onRemove: () => {
			setFileList([]);
		},
		beforeUpload: (file: File) => {
			const reader = new FileReader();
			reader.readAsDataURL(file);
			reader.onload = () => {
				setFileList([
					{
						uid: file.name,
						name: file.name,
						status: 'done',
						url: reader.result as string,
					},
				]);
			};
			return false; // Prevent auto upload
		},
		fileList,
	};

	const columns = [
		{
			title: 'Tên điểm đến',
			dataIndex: 'name',
			key: 'name',
			render: (text: string, record: Destination) => (
				<Space>
					<img src={record.image} alt={text} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4 }} />
					<span>{text}</span>
				</Space>
			),
		},
		{
			title: 'Địa điểm',
			dataIndex: 'location',
			key: 'location',
		},
		{
			title: 'Loại hình',
			dataIndex: 'type',
			key: 'type',
			render: (type: DestinationType) => <Tag color='blue'>{type}</Tag>,
		},
		{
			title: 'Đánh giá',
			dataIndex: 'rating',
			key: 'rating',
			render: (rating: number) => <Rate disabled defaultValue={rating} allowHalf style={{ fontSize: 12 }} />,
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, record: Destination) => (
				<Space size='middle'>
					<Button icon={<EditOutlined />} onClick={() => handleEdit(record)}>
						Sửa
					</Button>
					<Popconfirm title='Bạn có chắc chắn muốn xóa?' onConfirm={() => handleDelete(record.id)}>
						<Button icon={<DeleteOutlined />} danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
				<h2>Quản lý điểm đến</h2>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
					Thêm điểm đến
				</Button>
			</div>

			<Table columns={columns} dataSource={destinations} rowKey='id' />

			<Modal
				title={editingDestination ? 'Sửa điểm đến' : 'Thêm điểm đến'}
				visible={isModalVisible}
				onOk={handleModalOk}
				onCancel={() => setIsModalVisible(false)}
				width={700}
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='name' label='Tên điểm đến' rules={[{ required: true }]}>
						<Input />
					</Form.Item>
					<Form.Item name='location' label='Địa điểm' rules={[{ required: true }]}>
						<Input />
					</Form.Item>
					<Form.Item label='Hình ảnh' rules={[{ required: true }]}>
						<Upload {...uploadProps}>
							<Button icon={<UploadOutlined />}>Chọn hình ảnh</Button>
						</Upload>
						{fileList.length > 0 && fileList[0].url && (
							<div style={{ marginTop: 16 }}>
								<img
									src={fileList[0].url}
									alt='Preview'
									style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 4 }}
								/>
							</div>
						)}
					</Form.Item>
					<Space size='large'>
						<Form.Item name='type' label='Loại hình' rules={[{ required: true }]}>
							<Select style={{ width: 150 }}>
								<Option value='Beach'>Biển</Option>
								<Option value='Mountain'>Núi</Option>
								<Option value='City'>Thành phố</Option>
								<Option value='Island'>Hòn đảo</Option>
							</Select>
						</Form.Item>
						<Form.Item name='rating' label='Đánh giá' rules={[{ required: true }]}>
							<Rate allowHalf />
						</Form.Item>
						<Form.Item name='priceLevel' label='Mức giá (1-5)'>
							<InputNumber min={1} max={5} />
						</Form.Item>
					</Space>
					<Form.Item name='description' label='Mô tả'>
						<Input.TextArea rows={3} />
					</Form.Item>
					<div style={{ marginBottom: 16, fontWeight: 'bold' }}>Chi phí trung bình (ngàn VNĐ)</div>
					<Row gutter={16}>
						<Col span={6}>
							<Form.Item name={['costs', 'dining']} label='Ăn uống'>
								<InputNumber style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={6}>
							<Form.Item name={['costs', 'accommodation']} label='Lưu trú'>
								<InputNumber style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={6}>
							<Form.Item name={['costs', 'transport']} label='Di chuyển'>
								<InputNumber style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={6}>
							<Form.Item name={['costs', 'other']} label='Khác'>
								<InputNumber style={{ width: '100%' }} />
							</Form.Item>
						</Col>
					</Row>
					<Form.Item name='visitTime' label='Thời gian tham quan trung bình (giờ)'>
						<InputNumber />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default QuanLyDiemDen;
