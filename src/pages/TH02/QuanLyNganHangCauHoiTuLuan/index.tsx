import { Button, Card, Form, Input, message, Select, Space, Table, Tabs, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { CauHoiModal, DeThiModal, KhoiKienThucModal, MonHocModal } from './components/Modals';
import type { CauHoi, DeThi, KhoiKienThuc, MonHoc } from './types';
import { STORAGE_KEYS } from './types';

const { Title } = Typography;
const { TextArea } = Input;

const QuanLyNganHangCauHoiTuLuan = () => {
	const [messageApi, contextHolder] = message.useMessage();

	const [khoiKienThuc, setKhoiKienThuc] = useState<KhoiKienThuc[]>([]);
	const [monHoc, setMonHoc] = useState<MonHoc[]>([]);
	const [cauHoi, setCauHoi] = useState<CauHoi[]>([]);
	const [deThi, setDeThi] = useState<DeThi[]>([]);

	const [khoiModal, setKhoiModal] = useState<{ open: boolean; editing: KhoiKienThuc | null }>({
		open: false,
		editing: null,
	});
	const [monHocModal, setMonHocModal] = useState<{ open: boolean; editing: MonHoc | null }>({
		open: false,
		editing: null,
	});
	const [cauHoiModal, setCauHoiModal] = useState<{ open: boolean; editing: CauHoi | null }>({
		open: false,
		editing: null,
	});
	const [deThiModal, setDeThiModal] = useState<{ open: boolean; editing: DeThi | null }>({
		open: false,
		editing: null,
	});

	const [formKhoi] = Form.useForm();
	const [formMonHoc] = Form.useForm();
	const [formCauHoi] = Form.useForm();
	const [formDeThi] = Form.useForm();

	useEffect(() => {
		const savedKhoiKienThuc = localStorage.getItem(STORAGE_KEYS.KHOI_KIEN_THUC);
		if (savedKhoiKienThuc) {
			setKhoiKienThuc(JSON.parse(savedKhoiKienThuc));
		} else {
			const defaultData: KhoiKienThuc[] = [
				{ id: '1', ten: 'Toán học', moTa: 'Khối kiến thức Toán học' },
				{ id: '2', ten: 'Vật lý', moTa: 'Khối kiến thức Vật lý' },
				{ id: '3', ten: 'Hóa học', moTa: 'Khối kiến thức Hóa học' },
			];
			setKhoiKienThuc(defaultData);
			localStorage.setItem(STORAGE_KEYS.KHOI_KIEN_THUC, JSON.stringify(defaultData));
		}

		const savedMonHoc = localStorage.getItem(STORAGE_KEYS.MON_HOC);
		if (savedMonHoc) {
			setMonHoc(JSON.parse(savedMonHoc));
		} else {
			const defaultData: MonHoc[] = [
				{ id: '1', ma: 'TOAN10', ten: 'Toán 10', khoiKienThucId: '1' },
				{ id: '2', ma: 'TOAN11', ten: 'Toán 11', khoiKienThucId: '1' },
				{ id: '3', ma: 'LY10', ten: 'Vật lý 10', khoiKienThucId: '2' },
			];
			setMonHoc(defaultData);
			localStorage.setItem(STORAGE_KEYS.MON_HOC, JSON.stringify(defaultData));
		}

		const savedCauHoi = localStorage.getItem(STORAGE_KEYS.CAU_HOI);
		if (savedCauHoi) {
			setCauHoi(JSON.parse(savedCauHoi));
		} else {
			const defaultData: CauHoi[] = [
				{
					id: '1',
					ma: 'CH001',
					cauHoi: 'Giải phương trình x² - 5x + 6 = 0',
					monHocId: '1',
					dapAn: 'x = 2 hoặc x = 3',
					doKho: 'de',
				},
				{
					id: '2',
					ma: 'CH002',
					cauHoi: 'Chứng minh định lý Pytago',
					monHocId: '1',
					dapAn: 'a² + b² = c²',
					doKho: 'trungbinh',
				},
				{ id: '3', ma: 'CH003', cauHoi: 'Tính tích phân ∫x²dx', monHocId: '1', dapAn: 'x³/3 + C', doKho: 'kho' },
			];
			setCauHoi(defaultData);
			localStorage.setItem(STORAGE_KEYS.CAU_HOI, JSON.stringify(defaultData));
		}

		const savedDeThi = localStorage.getItem(STORAGE_KEYS.DE_THI);
		if (savedDeThi) {
			setDeThi(JSON.parse(savedDeThi));
		}
	}, []);

	const saveKhoiKienThuc = (data: KhoiKienThuc[]) => {
		setKhoiKienThuc(data);
		localStorage.setItem(STORAGE_KEYS.KHOI_KIEN_THUC, JSON.stringify(data));
	};

	const saveMonHoc = (data: MonHoc[]) => {
		setMonHoc(data);
		localStorage.setItem(STORAGE_KEYS.MON_HOC, JSON.stringify(data));
	};

	const saveCauHoi = (data: CauHoi[]) => {
		setCauHoi(data);
		localStorage.setItem(STORAGE_KEYS.CAU_HOI, JSON.stringify(data));
	};

	const saveDeThi = (data: DeThi[]) => {
		setDeThi(data);
		localStorage.setItem(STORAGE_KEYS.DE_THI, JSON.stringify(data));
	};

	const getKhoiKienThucName = (id: string) => khoiKienThuc.find((k) => k.id === id)?.ten || 'N/A';
	const getMonHocName = (id: string) => monHoc.find((m) => m.id === id)?.ten || 'N/A';

	const handleAddKhoi = () => {
		formKhoi.resetFields();
		setKhoiModal({ open: true, editing: null });
	};

	const handleEditKhoi = (record: KhoiKienThuc) => {
		formKhoi.setFieldsValue(record);
		setKhoiModal({ open: true, editing: record });
	};

	const handleDeleteKhoi = (record: KhoiKienThuc) => {
		const newData = khoiKienThuc.filter((k) => k.id !== record.id);
		saveKhoiKienThuc(newData);
		messageApi.success('Xóa khối kiến thức thành công!');
	};

	const handleSaveKhoi = () => {
		formKhoi.validateFields().then((values) => {
			if (khoiModal.editing) {
				const newData = khoiKienThuc.map((k) => (k.id === khoiModal.editing?.id ? { ...k, ...values } : k));
				saveKhoiKienThuc(newData);
				messageApi.success('Cập nhật khối kiến thức thành công!');
			} else {
				const newKhoi: KhoiKienThuc = { ...values, id: Date.now().toString() };
				saveKhoiKienThuc([...khoiKienThuc, newKhoi]);
				messageApi.success('Thêm khối kiến thức thành công!');
			}
			setKhoiModal({ open: false, editing: null });
		});
	};

	const handleAddMonHoc = () => {
		formMonHoc.resetFields();
		setMonHocModal({ open: true, editing: null });
	};

	const handleEditMonHoc = (record: MonHoc) => {
		formMonHoc.setFieldsValue(record);
		setMonHocModal({ open: true, editing: record });
	};

	const handleDeleteMonHoc = (record: MonHoc) => {
		const newData = monHoc.filter((m) => m.id !== record.id);
		saveMonHoc(newData);
		messageApi.success('Xóa môn học thành công!');
	};

	const handleSaveMonHoc = () => {
		formMonHoc.validateFields().then((values) => {
			if (monHocModal.editing) {
				const newData = monHoc.map((m) => (m.id === monHocModal.editing?.id ? { ...m, ...values } : m));
				saveMonHoc(newData);
				messageApi.success('Cập nhật môn học thành công!');
			} else {
				const newMonHoc: MonHoc = { ...values, id: Date.now().toString() };
				saveMonHoc([...monHoc, newMonHoc]);
				messageApi.success('Thêm môn học thành công!');
			}
			setMonHocModal({ open: false, editing: null });
		});
	};

	const handleAddCauHoi = () => {
		formCauHoi.resetFields();
		setCauHoiModal({ open: true, editing: null });
	};

	const handleEditCauHoi = (record: CauHoi) => {
		formCauHoi.setFieldsValue(record);
		setCauHoiModal({ open: true, editing: record });
	};

	const handleDeleteCauHoi = (record: CauHoi) => {
		const newData = cauHoi.filter((c) => c.id !== record.id);
		saveCauHoi(newData);
		messageApi.success('Xóa câu hỏi thành công!');
	};

	const handleSaveCauHoi = () => {
		formCauHoi.validateFields().then((values) => {
			if (cauHoiModal.editing) {
				const newData = cauHoi.map((c) => (c.id === cauHoiModal.editing?.id ? { ...c, ...values } : c));
				saveCauHoi(newData);
				messageApi.success('Cập nhật câu hỏi thành công!');
			} else {
				const newCauHoi: CauHoi = { ...values, id: Date.now().toString() };
				saveCauHoi([...cauHoi, newCauHoi]);
				messageApi.success('Thêm câu hỏi thành công!');
			}
			setCauHoiModal({ open: false, editing: null });
		});
	};

	const handleAddDeThi = () => {
		formDeThi.resetFields();
		setDeThiModal({ open: true, editing: null });
	};

	const handleEditDeThi = (record: DeThi) => {
		formDeThi.setFieldsValue(record);
		setDeThiModal({ open: true, editing: record });
	};

	const handleDeleteDeThi = (record: DeThi) => {
		const newData = deThi.filter((d) => d.id !== record.id);
		saveDeThi(newData);
		messageApi.success('Xóa đề thi thành công!');
	};

	const handleSaveDeThi = () => {
		formDeThi.validateFields().then((values) => {
			if (deThiModal.editing) {
				const newData = deThi.map((d) => (d.id === deThiModal.editing?.id ? { ...d, ...values } : d));
				saveDeThi(newData);
				messageApi.success('Cập nhật đề thi thành công!');
			} else {
				const newDeThi: DeThi = {
					...values,
					id: Date.now().toString(),
					ngayTao: new Date().toLocaleDateString('vi-VN'),
					soCauHoi: values.cauHoiIds?.length || 0,
				};
				saveDeThi([...deThi, newDeThi]);
				messageApi.success('Tạo đề thi thành công!');
			}
			setDeThiModal({ open: false, editing: null });
		});
	};

	const columnsKhoiKienThuc = [
		{ title: 'Mã', dataIndex: 'id', key: 'id' },
		{ title: 'Tên khối kiến thức', dataIndex: 'ten', key: 'ten' },
		{ title: 'Mô tả', dataIndex: 'moTa', key: 'moTa' },
		{
			title: 'Hành động',
			key: 'action',
			render: (_: unknown, record: KhoiKienThuc) => (
				<Space>
					<Button type='link' onClick={() => handleEditKhoi(record)}>
						Sửa
					</Button>
					<Button type='link' danger onClick={() => handleDeleteKhoi(record)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	const columnsMonHoc = [
		{ title: 'Mã môn', dataIndex: 'ma', key: 'ma' },
		{ title: 'Tên môn học', dataIndex: 'ten', key: 'ten' },
		{
			title: 'Khối kiến thức',
			dataIndex: 'khoiKienThucId',
			key: 'khoiKienThucId',
			render: (id: string) => getKhoiKienThucName(id),
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: unknown, record: MonHoc) => (
				<Space>
					<Button type='link' onClick={() => handleEditMonHoc(record)}>
						Sửa
					</Button>
					<Button type='link' danger onClick={() => handleDeleteMonHoc(record)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	const columnsCauHoi = [
		{ title: 'Mã câu hỏi', dataIndex: 'ma', key: 'ma' },
		{ title: 'Câu hỏi', dataIndex: 'cauHoi', key: 'cauHoi', width: '30%' },
		{
			title: 'Môn học',
			dataIndex: 'monHocId',
			key: 'monHocId',
			render: (id: string) => getMonHocName(id),
		},
		{
			title: 'Độ khó',
			dataIndex: 'doKho',
			key: 'doKho',
			render: (level: string) => {
				const colors: Record<string, string> = { de: 'green', trungbinh: 'orange', kho: 'red' };
				const labels: Record<string, string> = { de: 'Dễ', trungbinh: 'Trung bình', kho: 'Khó' };
				return <span style={{ color: colors[level] }}>{labels[level]}</span>;
			},
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: unknown, record: CauHoi) => (
				<Space>
					<Button type='link' onClick={() => handleEditCauHoi(record)}>
						Sửa
					</Button>
					<Button type='link' danger onClick={() => handleDeleteCauHoi(record)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	const columnsDeThi = [
		{ title: 'Mã đề', dataIndex: 'id', key: 'id' },
		{ title: 'Tên đề thi', dataIndex: 'ten', key: 'ten' },
		{ title: 'Ngày tạo', dataIndex: 'ngayTao', key: 'ngayTao' },
		{ title: 'Số câu hỏi', dataIndex: 'soCauHoi', key: 'soCauHoi' },
		{
			title: 'Hành động',
			key: 'action',
			render: (_: unknown, record: DeThi) => (
				<Space>
					<Button type='link' onClick={() => handleEditDeThi(record)}>
						Sửa
					</Button>
					<Button type='link' danger onClick={() => handleDeleteDeThi(record)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	return (
		<>
			{contextHolder}
			<Title level={2}>Quản lý ngân hàng câu hỏi tự luận</Title>
			<Card>
				<Tabs defaultActiveKey='khoikienthuc'>
					<Tabs.TabPane tab='Quản lý khối kiến thức' key='khoikienthuc'>
						<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
							<span />
							<Button type='primary' onClick={handleAddKhoi}>
								Thêm khối kiến thức
							</Button>
						</div>
						<Table dataSource={khoiKienThuc} columns={columnsKhoiKienThuc} rowKey='id' pagination={{ pageSize: 10 }} />
					</Tabs.TabPane>

					<Tabs.TabPane tab='Quản lý môn học' key='monhoc'>
						<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
							<span />
							<Button type='primary' onClick={handleAddMonHoc}>
								Thêm môn học
							</Button>
						</div>
						<Table dataSource={monHoc} columns={columnsMonHoc} rowKey='id' pagination={{ pageSize: 10 }} />
					</Tabs.TabPane>

					<Tabs.TabPane tab='Quản lý câu hỏi' key='cauhoi'>
						<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
							<span />
							<Button type='primary' onClick={handleAddCauHoi}>
								Thêm câu hỏi
							</Button>
						</div>
						<Table dataSource={cauHoi} columns={columnsCauHoi} rowKey='id' pagination={{ pageSize: 10 }} />
					</Tabs.TabPane>

					<Tabs.TabPane tab='Tạo đề thi' key='dethi'>
						<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
							<span />
							<Button type='primary' onClick={handleAddDeThi}>
								Tạo đề thi
							</Button>
						</div>
						<Table dataSource={deThi} columns={columnsDeThi} rowKey='id' pagination={{ pageSize: 10 }} />
					</Tabs.TabPane>
				</Tabs>
			</Card>

			<KhoiKienThucModal
				open={khoiModal.open}
				editing={khoiModal.editing}
				form={formKhoi}
				onCancel={() => setKhoiModal({ open: false, editing: null })}
			>
				<Form form={formKhoi} layout='vertical'>
					<Form.Item name='ten' label='Tên khối kiến thức' rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='moTa' label='Mô tả'>
						<Input />
					</Form.Item>
					<Button type='primary' onClick={handleSaveKhoi}>
						Lưu
					</Button>
				</Form>
			</KhoiKienThucModal>

			<MonHocModal
				open={monHocModal.open}
				editing={monHocModal.editing}
				khoiKienThuc={khoiKienThuc}
				form={formMonHoc}
				onCancel={() => setMonHocModal({ open: false, editing: null })}
			>
				<Form form={formMonHoc} layout='vertical'>
					<Form.Item name='ma' label='Mã môn' rules={[{ required: true, message: 'Vui lòng nhập mã!' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='ten' label='Tên môn học' rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
						<Input />
					</Form.Item>
					<Form.Item
						name='khoiKienThucId'
						label='Khối kiến thức'
						rules={[{ required: true, message: 'Vui lòng chọn khối!' }]}
					>
						<Select>
							{khoiKienThuc.map((k) => (
								<Select.Option key={k.id} value={k.id}>
									{k.ten}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Button type='primary' onClick={handleSaveMonHoc}>
						Lưu
					</Button>
				</Form>
			</MonHocModal>

			<CauHoiModal
				open={cauHoiModal.open}
				editing={cauHoiModal.editing}
				monHoc={monHoc}
				form={formCauHoi}
				onCancel={() => setCauHoiModal({ open: false, editing: null })}
			>
				<Form form={formCauHoi} layout='vertical'>
					<Form.Item name='ma' label='Mã câu hỏi' rules={[{ required: true, message: 'Vui lòng nhập mã!' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='cauHoi' label='Câu hỏi' rules={[{ required: true, message: 'Vui lòng nhập câu hỏi!' }]}>
						<TextArea rows={3} />
					</Form.Item>
					<Form.Item name='dapAn' label='Đáp án' rules={[{ required: true, message: 'Vui lòng nhập đáp án!' }]}>
						<TextArea rows={2} />
					</Form.Item>
					<Form.Item name='monHocId' label='Môn học' rules={[{ required: true, message: 'Vui lòng chọn môn!' }]}>
						<Select>
							{monHoc.map((m) => (
								<Select.Option key={m.id} value={m.id}>
									{m.ten}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='doKho' label='Độ khó' rules={[{ required: true, message: 'Vui lòng chọn độ khó!' }]}>
						<Select>
							<Select.Option value='de'>Dễ</Select.Option>
							<Select.Option value='trungbinh'>Trung bình</Select.Option>
							<Select.Option value='kho'>Khó</Select.Option>
						</Select>
					</Form.Item>
					<Button type='primary' onClick={handleSaveCauHoi}>
						Lưu
					</Button>
				</Form>
			</CauHoiModal>

			<DeThiModal
				open={deThiModal.open}
				editing={deThiModal.editing}
				cauHoi={cauHoi}
				form={formDeThi}
				onCancel={() => setDeThiModal({ open: false, editing: null })}
			>
				<Form form={formDeThi} layout='vertical'>
					<Form.Item name='ten' label='Tên đề thi' rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='cauHoiIds' label='Chọn câu hỏi'>
						<Select mode='multiple' placeholder='Chọn câu hỏi'>
							{cauHoi.map((c) => (
								<Select.Option key={c.id} value={c.id}>
									{c.ma} - {c.cauHoi.substring(0, 50)}...
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Button type='primary' onClick={handleSaveDeThi}>
						Lưu
					</Button>
				</Form>
			</DeThiModal>
		</>
	);
};

export default QuanLyNganHangCauHoiTuLuan;
