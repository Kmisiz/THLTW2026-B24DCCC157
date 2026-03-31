import { Modal, Table } from 'antd';
import React from 'react';
import type { IMemberRegistration } from '../types';

interface RejectionHistoryModalProps {
	visible: boolean;
	record?: IMemberRegistration;
	onClose: () => void;
}

const RejectionHistoryModal: React.FC<RejectionHistoryModalProps> = ({ visible, record, onClose }) => {
	const columns = [
		{
			title: 'Lý do',
			dataIndex: 'reason',
			key: 'reason',
			render: (text: string) => <span>{text}</span>,
		},
		{
			title: 'Thời gian',
			dataIndex: 'timestamp',
			key: 'timestamp',
			render: (text: string) => <span>{text || 'N/A'}</span>,
		},
		{
			title: 'Người xử lý',
			dataIndex: 'admin',
			key: 'admin',
			render: (text: string) => <span>{text || 'Admin'}</span>,
		},
	];

	return (
		<Modal title={`Lịch sử từ chối - ${record?.name}`} open={visible} onCancel={onClose} footer={null} width={700}>
			<Table
				columns={columns}
				dataSource={record?.rejectionReasons || []}
				rowKey={(_, index) => index}
				pagination={false}
			/>
		</Modal>
	);
};

export default RejectionHistoryModal;
