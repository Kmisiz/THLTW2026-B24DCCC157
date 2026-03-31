import { Button, Form, Input, Modal, Radio, Space } from 'antd';
import React, { useState } from 'react';
import type { IMemberRegistration } from '../types';

interface RejectionModalProps {
	visible: boolean;
	record?: IMemberRegistration;
	onClose: () => void;
	onSubmit: (reason: string) => void;
}

const DEFAULT_REASONS = [
	'Thông tin không chính xác',
	'Không đáp ứng tiêu chí',
	'Quá số lượng tuyển dụng',
	'Lý do khác',
];

const RejectionModal: React.FC<RejectionModalProps> = ({ visible, record, onClose, onSubmit }) => {
	const [form] = Form.useForm();
	const [selectedReason, setSelectedReason] = useState<string>('');
	const [customReason, setCustomReason] = useState<string>('');

	const handleSubmit = () => {
		const reason = selectedReason === 'Lý do khác' ? customReason : selectedReason;
		if (!reason.trim()) {
			form.setFields([
				{
					name: 'reason',
					errors: ['Vui lòng chọn hoặc nhập lý do từ chối'],
				},
			]);
			return;
		}
		onSubmit(reason);
		setSelectedReason('');
		setCustomReason('');
		form.resetFields();
		onClose();
	};

	return (
		<Modal
			title={`Từ chối đơn đăng ký của ${record?.name}`}
			open={visible}
			onCancel={onClose}
			footer={[
				<Button key='back' onClick={onClose}>
					Hủy
				</Button>,
				<Button key='submit' type='primary' onClick={handleSubmit}>
					Xác nhận
				</Button>,
			]}
		>
			<Form form={form} layout='vertical'>
				<Form.Item label='Lý do từ chối' required>
					<Radio.Group value={selectedReason} onChange={(e) => setSelectedReason(e.target.value)}>
						<Space direction='vertical'>
							{DEFAULT_REASONS.map((reason) => (
								<Radio key={reason} value={reason}>
									{reason}
								</Radio>
							))}
						</Space>
					</Radio.Group>
				</Form.Item>

				{selectedReason === 'Lý do khác' && (
					<Form.Item label='Nhập lý do khác' required>
						<Input.TextArea
							placeholder='Nhập lý do từ chối...'
							value={customReason}
							onChange={(e) => setCustomReason(e.target.value)}
							rows={3}
						/>
					</Form.Item>
				)}
			</Form>
		</Modal>
	);
};

export default RejectionModal;
