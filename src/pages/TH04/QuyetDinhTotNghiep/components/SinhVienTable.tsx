import React from 'react';
import { Table } from 'antd';
import type { ThongTinVanBangProps } from '@/pages/TH04/ThongTinVanBang/types';

interface SinhVienTableProps {
	data: ThongTinVanBangProps[];
}

const SinhVienTable: React.FC<SinhVienTableProps> = ({ data }) => {
	const columns = [
		{ title: 'Số vào sổ', dataIndex: 'soVaoSo', key: 'soVaoSo', width: 100 },
		{ title: 'Số hiệu VB', dataIndex: 'soHieuVanBang', key: 'soHieuVanBang' },
		{ title: 'Mã SV', dataIndex: 'maSinhVien', key: 'maSinhVien' },
		{ title: 'Họ tên', dataIndex: 'hoTen', key: 'hoTen' },
		{ title: 'Ngày sinh', dataIndex: 'ngaySinh', key: 'ngaySinh' },
	];

	return <Table columns={columns} dataSource={data} rowKey='id' pagination={false} size='small' />;
};

export default SinhVienTable;
