import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Tag, message, Popconfirm, Space } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, LockOutlined, UnlockOutlined } from '@ant-design/icons';
import type { SoVanBangProps } from './types';
import { soVanBangService } from '@/models/TH04';

const QuanLySoVanBang: React.FC = () => {
	const [data, setData] = useState<SoVanBangProps[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingRecord, setEditingRecord] = useState<SoVanBangProps | null>(null);
	const [form] = Form.useForm();

	const loadData = () => {
		const list = soVanBangService.getAll();
		setData(list.sort((a, b) => b.nam - a.nam));
	};

	useEffect(() => {
		loadData();
	}, []);

	const handleAdd = () => {
		setEditingRecord(null);
		form.resetFields();
		setIsModalOpen(true);
	};

	const handleEdit = (record: SoVanBangProps) => {
		setEditingRecord(record);
		form.setFieldsValue(record);
		setIsModalOpen(true);
	};

	const handleDelete = (id: string) => {
		soVanBangService.delete(id);
		message.success('Xóa sổ văn bằng thành công');
		loadData();
	};

	const handleOpenSo = (id: string) => {
		soVanBangService.update(id, { trangThai: 'Mở', ngayDongSo: undefined });
		data.forEach((item) => {
			if (item.id !== id && item.trangThai === 'Mở') {
				soVanBangService.update(item.id, { trangThai: 'Đóng', ngayDongSo: new Date().toISOString() });
			}
		});
		message.success('Đã mở sổ văn bằng');
		loadData();
	};

	const handleCloseSo = (id: string) => {
		soVanBangService.update(id, { trangThai: 'Đóng', ngayDongSo: new Date().toISOString() });
		message.success('Đã đóng sổ văn bằng');
		loadData();
	};

	const handleSubmit = async () => {
		try {
			const values = await form.validateFields();
			if (editingRecord) {
				soVanBangService.update(editingRecord.id, values);
				message.success('Cập nhật sổ văn bằng thành công');
			} else {
				soVanBangService.create(values);
				message.success('Thêm sổ văn bằng mới thành công');
			}
			setIsModalOpen(false);
			loadData();
		} catch {
			message.error('Vui lòng điền đầy đủ thông tin');
		}
	};

	const columns = [
		{ title: 'Năm', dataIndex: 'nam', key: 'nam', width: 100 },
		{ title: 'Ngày mở sổ', dataIndex: 'ngayMoSo', key: 'ngayMoSo', width: 150 },
		{
			title: 'Ngày đóng sổ',
			dataIndex: 'ngayDongSo',
			key: 'ngayDongSo',
			width: 150,
			render: (text: string) => text || '-',
		},
		{ title: 'Số vào sổ hiện tại', dataIndex: 'soVaoSoHienTai', key: 'soVaoSoHienTai', width: 150 },
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			key: 'trangThai',
			width: 120,
			render: (status: string) => <Tag color={status === 'Mở' ? 'green' : 'red'}>{status}</Tag>,
		},
		{ title: 'Ghi chú', dataIndex: 'ghiChu', key: 'ghiChu' },
		{
			title: 'Thao tác',
			key: 'action',
			width: 200,
			fixed: 'right' as const,
			render: (_: unknown, record: SoVanBangProps) => (
				<Space>
					<Button type='link' icon={<EditOutlined />} onClick={() => handleEdit(record)} />
					{record.trangThai === 'Mở' ? (
						<Button type='link' icon={<LockOutlined />} onClick={() => handleCloseSo(record.id)} />
					) : (
						<Button type='link' icon={<UnlockOutlined />} onClick={() => handleOpenSo(record.id)} />
					)}
					<Popconfirm
						title='Bạn có chắc muốn xóa?'
						onConfirm={() => handleDelete(record.id)}
						okText='Xóa'
						cancelText='Hủy'
					>
						<Button type='link' danger icon={<DeleteOutlined />} />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div>
			<div style={{ marginBottom: 16 }}>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
					Thêm sổ văn bằng mới
				</Button>
			</div>

			<Table columns={columns} dataSource={data} rowKey='id' pagination={{ pageSize: 10 }} scroll={{ x: 1000 }} />

			<Modal
				title={editingRecord ? 'Sửa sổ văn bằng' : 'Thêm sổ văn bằng mới'}
				visible={isModalOpen}
				onOk={handleSubmit}
				onCancel={() => setIsModalOpen(false)}
				okText={editingRecord ? 'Cập nhật' : 'Thêm mới'}
				cancelText='Hủy'
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='nam' label='Năm' rules={[{ required: true, message: 'Vui lòng nhập năm' }]}>
						<InputNumber min={2000} max={2100} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item
						name='ngayMoSo'
						label='Ngày mở sổ'
						rules={[{ required: true, message: 'Vui lòng chọn ngày mở sổ' }]}
					>
						<Input type='date' />
					</Form.Item>
					<Form.Item name='ghiChu' label='Ghi chú'>
						<Input.TextArea rows={3} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default QuanLySoVanBang;
