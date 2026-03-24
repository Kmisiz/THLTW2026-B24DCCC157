import React from 'react';
import { Table, Space, Button } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import type { ThongTinVanBangProps, QuyetDinhForSelect, ThuocTinhDisplay } from '../types';

interface VanBangTableProps {
	data: ThongTinVanBangProps[];
	quyetDinhList: QuyetDinhForSelect[];
	thuocTinhList: ThuocTinhDisplay[];
	onEdit: (record: ThongTinVanBangProps) => void;
	onDelete: (id: string) => void;
	onViewDetail: (record: ThongTinVanBangProps) => void;
}

const VanBangTable: React.FC<VanBangTableProps> = ({
	data,
	quyetDinhList,
	thuocTinhList,
	onEdit,
	onDelete,
	onViewDetail,
}) => {
	const getQuyetDinhInfo = (id: string) => {
		const qd = quyetDinhList.find((q) => q.id === id);
		return qd ? `${qd.soQuyetDinh} - ${qd.trichYeu}` : '-';
	};

	const defaultColumns = [
		{ title: 'Số vào sổ', dataIndex: 'soVaoSo', key: 'soVaoSo', width: 100 },
		{ title: 'Số hiệu VB', dataIndex: 'soHieuVanBang', key: 'soHieuVanBang', width: 150 },
		{ title: 'Mã SV', dataIndex: 'maSinhVien', key: 'maSinhVien', width: 120 },
		{ title: 'Họ tên', dataIndex: 'hoTen', key: 'hoTen' },
		{ title: 'Ngày sinh', dataIndex: 'ngaySinh', key: 'ngaySinh', width: 120 },
		{
			title: 'Quyết định',
			dataIndex: 'quyetDinhId',
			key: 'quyetDinhId',
			width: 200,
			render: (id: string) => getQuyetDinhInfo(id),
		},
	];

	const dynamicColumns = thuocTinhList.map((tt) => ({
		title: tt.tenThuocTinh,
		dataIndex: tt.id,
		key: tt.id,
		width: 150,
	}));

	const actionColumn = {
		title: 'Thao tác',
		key: 'action',
		width: 150,
		fixed: 'right' as const,
		render: (_: unknown, record: ThongTinVanBangProps) => (
			<Space>
				<Button type='link' icon={<EyeOutlined />} onClick={() => onViewDetail(record)} />
				<Button type='link' icon={<EditOutlined />} onClick={() => onEdit(record)} />
				<Button type='link' danger icon={<DeleteOutlined />} onClick={() => onDelete(record.id)} />
			</Space>
		),
	};

	return (
		<Table
			columns={[...defaultColumns, ...dynamicColumns, actionColumn]}
			dataSource={data}
			rowKey='id'
			pagination={{ pageSize: 10 }}
			scroll={{ x: 1500 }}
		/>
	);
};

export default VanBangTable;
