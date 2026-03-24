import React from 'react';
import { Table, Space, Button } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import type { QuyetDinhTotNghiepProps } from '../types';

interface QuyetDinhTableProps {
	data: QuyetDinhTotNghiepProps[];
	soVanBangInfo: (id: string) => string;
	onEdit: (record: QuyetDinhTotNghiepProps) => void;
	onDelete: (id: string) => void;
	onViewDetail: (record: QuyetDinhTotNghiepProps) => void;
}

const QuyetDinhTable: React.FC<QuyetDinhTableProps> = ({ data, soVanBangInfo, onEdit, onDelete, onViewDetail }) => {
	const columns = [
		{ title: 'Số QĐ', dataIndex: 'soQuyetDinh', key: 'soQuyetDinh', width: 120 },
		{ title: 'Ngày ban hành', dataIndex: 'ngayBanHanh', key: 'ngayBanHanh', width: 130 },
		{ title: 'Trích yếu', dataIndex: 'trichYeu', key: 'trichYeu' },
		{
			title: 'Sổ văn bằng',
			dataIndex: 'soVanBangId',
			key: 'soVanBangId',
			width: 120,
			render: (id: string) => soVanBangInfo(id),
		},
		{ title: 'Số SV', dataIndex: 'soLuongSinhVien', key: 'soLuongSinhVien', width: 80 },
		{ title: 'Lượt tra cứu', dataIndex: 'luotTraCuu', key: 'luotTraCuu', width: 100 },
		{
			title: 'Thao tác',
			key: 'action',
			width: 150,
			fixed: 'right' as const,
			render: (_: unknown, record: QuyetDinhTotNghiepProps) => (
				<Space>
					<Button type='link' icon={<EyeOutlined />} onClick={() => onViewDetail(record)} />
					<Button type='link' icon={<EditOutlined />} onClick={() => onEdit(record)} />
					<Button type='link' danger icon={<DeleteOutlined />} onClick={() => onDelete(record.id)} />
				</Space>
			),
		},
	];

	return <Table columns={columns} dataSource={data} rowKey='id' pagination={{ pageSize: 10 }} scroll={{ x: 900 }} />;
};

export default QuyetDinhTable;
