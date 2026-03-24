import { Tag, Space, Button } from 'antd';
import { EditOutlined, DeleteOutlined, LockOutlined, UnlockOutlined } from '@ant-design/icons';
import type { SoVanBangProps } from '../types';

export interface SoVanBangTableColumns {
	onEdit: (record: SoVanBangProps) => void;
	onDelete: (id: string) => void;
	onOpenSo: (id: string) => void;
	onCloseSo: (id: string) => void;
}

export const getSoVanBangColumns = (callbacks: SoVanBangTableColumns) => [
	{
		title: 'Năm',
		dataIndex: 'nam',
		key: 'nam',
		width: 100,
	},
	{
		title: 'Ngày mở sổ',
		dataIndex: 'ngayMoSo',
		key: 'ngayMoSo',
		width: 150,
	},
	{
		title: 'Ngày đóng sổ',
		dataIndex: 'ngayDongSo',
		key: 'ngayDongSo',
		width: 150,
		render: (text: string) => text || '-',
	},
	{
		title: 'Số vào sổ hiện tại',
		dataIndex: 'soVaoSoHienTai',
		key: 'soVaoSoHienTai',
		width: 150,
	},
	{
		title: 'Trạng thái',
		dataIndex: 'trangThai',
		key: 'trangThai',
		width: 120,
		render: (status: string) => <Tag color={status === 'Mở' ? 'green' : 'red'}>{status}</Tag>,
	},
	{
		title: 'Ghi chú',
		dataIndex: 'ghiChu',
		key: 'ghiChu',
	},
	{
		title: 'Thao tác',
		key: 'action',
		width: 200,
		fixed: 'right' as const,
		render: (_: unknown, record: SoVanBangProps) => (
			<Space>
				<Button type='link' icon={<EditOutlined />} onClick={() => callbacks.onEdit(record)} />
				{record.trangThai === 'Mở' ? (
					<Button type='link' icon={<LockOutlined />} onClick={() => callbacks.onCloseSo(record.id)} />
				) : (
					<Button type='link' icon={<UnlockOutlined />} onClick={() => callbacks.onOpenSo(record.id)} />
				)}
				<Button type='link' danger icon={<DeleteOutlined />} onClick={() => callbacks.onDelete(record.id)} />
			</Space>
		),
	},
];
