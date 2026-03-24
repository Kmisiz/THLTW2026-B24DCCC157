import React from 'react';
import { Table, Tag, Space, Button } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ThuocTinhBieuMauProps, KieuDuLieu } from '../types';

interface ThuocTinhTableProps {
	data: ThuocTinhBieuMauProps[];
	onEdit: (record: ThuocTinhBieuMauProps) => void;
	onDelete: (id: string) => void;
}

const getKieuDuLieuColor = (kieu: KieuDuLieu) => {
	switch (kieu) {
		case 'String':
			return 'blue';
		case 'Number':
			return 'green';
		case 'Date':
			return 'orange';
		default:
			return 'default';
	}
};

const ThuocTinhTable: React.FC<ThuocTinhTableProps> = ({ data, onEdit, onDelete }) => {
	const columns = [
		{ title: 'Thứ tự', dataIndex: 'thuTu', key: 'thuTu', width: 80 },
		{ title: 'Tên thuộc tính', dataIndex: 'tenThuocTinh', key: 'tenThuocTinh' },
		{
			title: 'Kiểu dữ liệu',
			dataIndex: 'kieuDuLieu',
			key: 'kieuDuLieu',
			width: 130,
			render: (kieu: KieuDuLieu) => <Tag color={getKieuDuLieuColor(kieu)}>{kieu}</Tag>,
		},
		{
			title: 'Bắt buộc',
			dataIndex: 'batBuoc',
			key: 'batBuoc',
			width: 100,
			render: (batBuoc: boolean) => <Tag color={batBuoc ? 'red' : 'default'}>{batBuoc ? 'Có' : 'Không'}</Tag>,
		},
		{ title: 'Ghi chú', dataIndex: 'ghiChu', key: 'ghiChu' },
		{
			title: 'Thao tác',
			key: 'action',
			width: 150,
			fixed: 'right' as const,
			render: (_: unknown, record: ThuocTinhBieuMauProps) => (
				<Space>
					<Button type='link' icon={<EditOutlined />} onClick={() => onEdit(record)} />
					<Button type='link' danger icon={<DeleteOutlined />} onClick={() => onDelete(record.id)} />
				</Space>
			),
		},
	];

	return <Table columns={columns} dataSource={data} rowKey='id' pagination={false} />;
};

export default ThuocTinhTable;
