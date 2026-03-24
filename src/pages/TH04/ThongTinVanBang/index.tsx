import React, { useState, useEffect } from 'react';
import { Button, Modal, Form, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { ThongTinVanBangProps, QuyetDinhForSelect, ThuocTinhDisplay } from './types';
import { VanBangForm, VanBangTable, VanBangDetail } from './components';
import { thongTinVanBangService, quyetDinhService, thuocTinhService, soVanBangService } from '@/models/TH04';

const ThongTinVanBang: React.FC = () => {
	const [data, setData] = useState<ThongTinVanBangProps[]>([]);
	const [quyetDinhList, setQuyetDinhList] = useState<QuyetDinhForSelect[]>([]);
	const [thuocTinhList, setThuocTinhList] = useState<ThuocTinhDisplay[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isDetailOpen, setIsDetailOpen] = useState(false);
	const [editingRecord, setEditingRecord] = useState<ThongTinVanBangProps | null>(null);
	const [detailRecord, setDetailRecord] = useState<ThongTinVanBangProps | null>(null);
	const [form] = Form.useForm();

	const loadData = () => {
		const list = thongTinVanBangService.getAll() as unknown as ThongTinVanBangProps[];
		setData(list.sort((a, b) => b.soVaoSo - a.soVaoSo));
		const qdList = quyetDinhService.getAll().map((qd) => ({
			id: qd.id,
			soQuyetDinh: qd.soQuyetDinh,
			trichYeu: qd.trichYeu,
			soVanBangId: qd.soVanBangId,
		}));
		setQuyetDinhList(qdList);
		const ttList = thuocTinhService.getAll().map((tt) => ({
			id: tt.id,
			tenThuocTinh: tt.tenThuocTinh,
			kieuDuLieu: tt.kieuDuLieu,
			batBuoc: tt.batBuoc,
			thuTu: tt.thuTu,
		}));
		setThuocTinhList(ttList.sort((a, b) => a.thuTu - b.thuTu));
	};

	useEffect(() => {
		loadData();
	}, []);

	const handleAdd = () => {
		setEditingRecord(null);
		form.resetFields();
		const activeSo = soVanBangService.getActive();
		if (activeSo) {
			const qdOfSo = quyetDinhList.filter((qd) => qd.soVanBangId === activeSo.id);
			if (qdOfSo.length > 0) {
				form.setFieldsValue({ quyetDinhId: qdOfSo[0].id });
			}
		}
		setIsModalOpen(true);
	};

	const handleEdit = (record: ThongTinVanBangProps) => {
		setEditingRecord(record);
		const editValues: Record<string, unknown> = {
			quyetDinhId: record.quyetDinhId,
			soHieuVanBang: record.soHieuVanBang,
			maSinhVien: record.maSinhVien,
			hoTen: record.hoTen,
			ngaySinh: record.ngaySinh,
		};
		thuocTinhList.forEach((tt) => {
			editValues[tt.id] = (record as unknown as Record<string, unknown>)[tt.id];
		});
		form.setFieldsValue(editValues);
		setIsModalOpen(true);
	};

	const handleViewDetail = (record: ThongTinVanBangProps) => {
		setDetailRecord(record);
		setIsDetailOpen(true);
	};

	const handleDelete = (id: string) => {
		thongTinVanBangService.delete(id);
		message.success('Xóa văn bằng thành công');
		loadData();
	};

	const handleSubmit = async () => {
		try {
			const values = await form.validateFields();
			const quyetDinh = quyetDinhList.find((qd) => qd.id === values.quyetDinhId);
			if (!quyetDinh) {
				message.error('Vui lòng chọn quyết định tốt nghiệp');
				return;
			}

			const submitData: Record<string, string | number> = {
				soHieuVanBang: values.soHieuVanBang,
				maSinhVien: values.maSinhVien,
				hoTen: values.hoTen,
				ngaySinh: values.ngaySinh,
				quyetDinhId: values.quyetDinhId,
			};

			thuocTinhList.forEach((tt) => {
				if (values[tt.id] !== undefined) {
					submitData[tt.id] = values[tt.id];
				}
			});

			if (editingRecord) {
				thongTinVanBangService.update(editingRecord.id, submitData);
				message.success('Cập nhật văn bằng thành công');
			} else {
				thongTinVanBangService.create(submitData as unknown as Omit<ThongTinVanBangProps, 'id' | 'soVaoSo'>);
				message.success('Thêm văn bằng mới thành công');
			}
			setIsModalOpen(false);
			loadData();
		} catch {
			message.error('Vui lòng điền đầy đủ thông tin bắt buộc');
		}
	};

	return (
		<div>
			<div style={{ marginBottom: 16 }}>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
					Thêm văn bằng mới
				</Button>
			</div>

			<VanBangTable
				data={data}
				quyetDinhList={quyetDinhList}
				thuocTinhList={thuocTinhList}
				onEdit={handleEdit}
				onDelete={handleDelete}
				onViewDetail={handleViewDetail}
			/>

			<Modal
				title={editingRecord ? 'Sửa văn bằng' : 'Thêm văn bằng mới'}
				visible={isModalOpen}
				onOk={handleSubmit}
				onCancel={() => setIsModalOpen(false)}
				okText={editingRecord ? 'Cập nhật' : 'Thêm mới'}
				cancelText='Hủy'
				width={700}
			>
				<VanBangForm form={form} quyetDinhList={quyetDinhList} thuocTinhList={thuocTinhList} />
			</Modal>

			<Modal
				title='Chi tiết văn bằng'
				visible={isDetailOpen}
				onCancel={() => setIsDetailOpen(false)}
				footer={null}
				width={600}
			>
				{detailRecord && (
					<VanBangDetail record={detailRecord} quyetDinhList={quyetDinhList} thuocTinhList={thuocTinhList} />
				)}
			</Modal>
		</div>
	);
};

export default ThongTinVanBang;
