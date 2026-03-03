import { Button, Col, Form, Input, InputNumber, Modal, Row, Select, Space } from 'antd';
import type { StudySession, Subject } from '../types';

interface SessionModalProps {
	visible: boolean;
	editingSession: StudySession | null;
	subjects: Subject[];
	onCancel: () => void;
	onSave: (values: Omit<StudySession, 'id'>) => void;
}

const SessionModal = ({ visible, editingSession, subjects, onCancel, onSave }: SessionModalProps) => {
	const [form] = Form.useForm();

	return (
		<Modal
			title={editingSession ? 'Sửa lịch học' : 'Thêm lịch học'}
			visible={visible}
			onCancel={onCancel}
			footer={null}
			width={600}
		>
			<Form form={form} layout='vertical' initialValues={editingSession || undefined} onFinish={onSave}>
				<Row gutter={16}>
					<Col span={12}>
						<Form.Item label='Môn học' name='subjectId' rules={[{ required: true, message: 'Chọn môn học!' }]}>
							<Select placeholder='Chọn môn học'>
								{subjects.map((s) => (
									<Select.Option key={s.id} value={s.id}>
										{s.name}
									</Select.Option>
								))}
							</Select>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							label='Thời lượng (phút)'
							name='duration'
							rules={[{ required: true, message: 'Nhập thời lượng!' }]}
						>
							<InputNumber min={1} style={{ width: '100%' }} placeholder='Nhập thời lượng' />
						</Form.Item>
					</Col>
				</Row>
				<Row gutter={16}>
					<Col span={12}>
						<Form.Item label='Ngày' name='date' rules={[{ required: true, message: 'Chọn ngày!' }]}>
							<Input type='date' />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item label='Giờ' name='time' rules={[{ required: true, message: 'Nhập giờ!' }]}>
							<Input type='time' />
						</Form.Item>
					</Col>
				</Row>
				<Form.Item label='Nội dung đã học' name='content' rules={[{ required: true, message: 'Nhập nội dung!' }]}>
					<Input.TextArea rows={2} placeholder='Nội dung đã học' />
				</Form.Item>
				<Form.Item label='Ghi chú' name='notes'>
					<Input.TextArea rows={2} placeholder='Ghi chú thêm (tùy chọn)' />
				</Form.Item>
				<div style={{ textAlign: 'right' }}>
					<Space>
						<Button onClick={onCancel}>Hủy</Button>
						<Button type='primary' htmlType='submit'>
							{editingSession ? 'Lưu' : 'Thêm'}
						</Button>
					</Space>
				</div>
			</Form>
		</Modal>
	);
};

export default SessionModal;
