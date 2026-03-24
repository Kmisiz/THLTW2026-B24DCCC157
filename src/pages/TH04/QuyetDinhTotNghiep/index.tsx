import React, { useState, useEffect } from 'react';
import { Button, Modal, Form, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { QuyetDinhTotNghiepProps, SoVanBangForSelect } from './types';
import { QuyetDinhForm, QuyetDinhTable, SinhVienTable } from './components';
import { quyetDinhService, soVanBangService, thongTinVanBangService } from '@/models/TH04';
import moment from 'moment';

const QuyetDinhTotNghiep: React.FC = () => {
	const [data, setData] = useState<QuyetDinhTotNghiepProps[]>([]);
	const [soVanBangList, setSoVanBangList] = useState<SoVanBangForSelect[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isDetailOpen, setIsDetailOpen] = useState(false);
	const [editingRecord, setEditingRecord] = useState<QuyetDinhTotNghiepProps | null>(null);
	const [detailRecord, setDetailRecord] = useState<QuyetDinhTotNghiepProps | null>(null);
	const [form] = Form.useForm();

	const loadData = () => {
		const list = quyetDinhService.getAll();
		setData(list.sort((a, b) => new Date(b.ngayBanHanh).getTime() - new Date(a.ngayBanHanh).getTime()));
		const soVBList = soVanBangService.getAll().map((so) => ({
			id: so.id,
			nam: so.nam,
			trangThai: so.trangThai,
		}));
		setSoVanBangList(soVBList);
	};

	useEffect(() => {
		loadData();
	}, []);

	const handleAdd = () => {
		setEditingRecord(null);
		form.resetFields();
		const activeSo = soVanBangService.getActive();
		if (activeSo) {
			form.setFieldsValue({ soVanBangId: activeSo.id });
		}
		setIsModalOpen(true);
	};

	const handleEdit = (record: QuyetDinhTotNghiepProps) => {
		setEditingRecord(record);
		form.setFieldsValue({
			...record,
			ngayBanHanh: record.ngayBanHanh ? moment(record.ngayBanHanh) : null,
		});
		setIsModalOpen(true);
	};

	const handleViewDetail = (record: QuyetDinhTotNghiepProps) => {
		setDetailRecord(record);
		setIsDetailOpen(true);
	};

	const handleDelete = (id: string) => {
		quyetDinhService.delete(id);
		message.success('Xóa quyết định thành công');
		loadData();
	};

	const handleSubmit = async () => {
		try {
			const values = await form.validateFields();
			const submitData = {
				...values,
				ngayBanHanh: values.ngayBanHanh?.format('YYYY-MM-DD') || '',
			};
			if (editingRecord) {
				quyetDinhService.update(editingRecord.id, submitData);
				message.success('Cập nhật quyết định thành công');
			} else {
				quyetDinhService.create(submitData);
				message.success('Thêm quyết định mới thành công');
			}
			setIsModalOpen(false);
			loadData();
		} catch {
			message.error('Vui lòng điền đầy đủ thông tin');
		}
	};

	const getSoVanBangInfo = (id: string) => {
		const so = soVanBangList.find((s) => s.id === id);
		return so ? `Năm ${so.nam}` : '-';
	};

	return (
		<div>
			<div style={{ marginBottom: 16 }}>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
					Thêm quyết định mới
				</Button>
			</div>

			<QuyetDinhTable
				data={data}
				soVanBangInfo={getSoVanBangInfo}
				onEdit={handleEdit}
				onDelete={handleDelete}
				onViewDetail={handleViewDetail}
			/>

			<Modal
				title={editingRecord ? 'Sửa quyết định' : 'Thêm quyết định mới'}
				visible={isModalOpen}
				onOk={handleSubmit}
				onCancel={() => setIsModalOpen(false)}
				okText={editingRecord ? 'Cập nhật' : 'Thêm mới'}
				cancelText='Hủy'
				width={600}
			>
				<QuyetDinhForm form={form} soVanBangList={soVanBangList} />
			</Modal>

			<Modal
				title='Chi tiết quyết định'
				visible={isDetailOpen}
				onCancel={() => setIsDetailOpen(false)}
				footer={null}
				width={800}
			>
				{detailRecord && (
					<>
						<p>
							<strong>Số QĐ:</strong> {detailRecord.soQuyetDinh}
						</p>
						<p>
							<strong>Ngày ban hành:</strong> {detailRecord.ngayBanHanh}
						</p>
						<p>
							<strong>Trích yếu:</strong> {detailRecord.trichYeu}
						</p>
						<p>
							<strong>Sổ văn bằng:</strong> {getSoVanBangInfo(detailRecord.soVanBangId)}
						</p>
						<p>
							<strong>Lượt tra cứu:</strong> {detailRecord.luotTraCuu}
						</p>
						<h4>Danh sách sinh viên trong quyết định:</h4>
						<SinhVienTable
							data={
								thongTinVanBangService.getByQuyetDinhId(
									detailRecord.id,
								) as unknown as import('@/pages/TH04/ThongTinVanBang/types').ThongTinVanBangProps[]
							}
						/>
					</>
				)}
			</Modal>
		</div>
	);
};

export default QuyetDinhTotNghiep;
