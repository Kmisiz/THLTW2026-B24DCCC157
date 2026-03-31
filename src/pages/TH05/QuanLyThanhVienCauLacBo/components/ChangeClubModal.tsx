import { Button, Form, Modal, Radio, Space } from 'antd';
import React, { useState } from 'react';

interface ChangeClubModalProps {
	visible: boolean;
	selectedCount: number;
	clubs: string[];
	onClose: () => void;
	onSubmit: (club: string) => void;
}

const CLUBS_LIST = ['Câu lạc bộ Tin học', 'Câu lạc bộ Tiếng Anh', 'Câu lạc bộ Thể thao', 'Câu lạc bộ Âm nhạc'];

const ChangeClubModal: React.FC<ChangeClubModalProps> = ({ visible, selectedCount, clubs, onClose, onSubmit }) => {
	const [form] = Form.useForm();
	const [selectedClub, setSelectedClub] = useState<string>('');

	const handleSubmit = () => {
		if (!selectedClub) {
			form.setFields([
				{
					name: 'club',
					errors: ['Vui lòng chọn câu lạc bộ'],
				},
			]);
			return;
		}
		onSubmit(selectedClub);
		setSelectedClub('');
		form.resetFields();
		onClose();
	};

	return (
		<Modal
			title={`Chọn CLB cho ${selectedCount} hoặc nhiều thành viên cùng lúc`}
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
				<Form.Item label='Chọn Câu lạc bộ' required>
					<Radio.Group value={selectedClub} onChange={(e) => setSelectedClub(e.target.value)}>
						<Space direction='vertical'>
							{CLUBS_LIST.map((club) => (
								<Radio key={club} value={club}>
									{club}
								</Radio>
							))}
						</Space>
					</Radio.Group>
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default ChangeClubModal;
