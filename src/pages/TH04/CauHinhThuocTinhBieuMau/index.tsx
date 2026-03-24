import React, { useState, useEffect } from 'react';
import { Button, Modal, Form, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { ThuocTinhBieuMauProps } from './types';
import { ThuocTinhForm, ThuocTinhTable } from './components';
import { thuocTinhService } from '@/models/TH04';

const CauHinhThuocTinhBieuMau: React.FC = () => {
	const [data, setData] = useState<ThuocTinhBieuMauProps[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingRecord, setEditingRecord] = useState<ThuocTinhBieuMauProps | null>(null);
	const [form] = Form.useForm();

	const loadData = () => {
		const list = thuocTinhService.getAll();
		setData(list.sort((a, b) => a.thuTu - b.thuTu));
	};

	useEffect(() => {
		loadData();
	}, []);

	const handleAdd = () => {
		setEditingRecord(null);
		form.resetFields();
		form.setFieldsValue({ thuTu: data.length + 1, batBuoc: false });
		setIsModalOpen(true);
	};

	const handleEdit = (record: ThuocTinhBieuMauProps) => {
		setEditingRecord(record);
		form.setFieldsValue(record);
		setIsModalOpen(true);
	};

	const handleDelete = (id: string) => {
		thuocTinhService.delete(id);
		message.success('Xóa thuộc tính thành công');
		loadData();
	};

	const handleSubmit = async () => {
		try {
			const values = await form.validateFields();
			if (editingRecord) {
				thuocTinhService.update(editingRecord.id, values);
				message.success('Cập nhật thuộc tính thành công');
			} else {
				thuocTinhService.create(values);
				message.success('Thêm thuộc tính mới thành công');
			}
			setIsModalOpen(false);
			loadData();
		} catch {
			message.error('Vui lòng điền đầy đủ thông tin');
		}
	};

	return (
		<div>
			<div style={{ marginBottom: 16 }}>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
					Thêm thuộc tính mới
				</Button>
			</div>

			<ThuocTinhTable data={data} onEdit={handleEdit} onDelete={handleDelete} />

			<Modal
				title={editingRecord ? 'Sửa thuộc tính' : 'Thêm thuộc tính mới'}
				visible={isModalOpen}
				onOk={handleSubmit}
				onCancel={() => setIsModalOpen(false)}
				okText={editingRecord ? 'Cập nhật' : 'Thêm mới'}
				cancelText='Hủy'
			>
				<ThuocTinhForm form={form} />
			</Modal>
		</div>
	);
};

export default CauHinhThuocTinhBieuMau;
