import { Button, Form, Input, InputNumber, Modal, Select, Space } from 'antd';
import type { MonthlyGoal, Subject } from '../types';

interface GoalModalProps {
	visible: boolean;
	editingGoal: MonthlyGoal | null;
	subjects: Subject[];
	currentMonth: string;
	onCancel: () => void;
	onSave: (values: Omit<MonthlyGoal, 'id'>) => void;
}

const GoalModal = ({ visible, editingGoal, subjects, currentMonth, onCancel, onSave }: GoalModalProps) => {
	const [form] = Form.useForm();

	return (
		<Modal title={editingGoal ? 'Sửa mục tiêu' : 'Thêm mục tiêu'} visible={visible} onCancel={onCancel} footer={null}>
			<Form form={form} layout='vertical' initialValues={editingGoal || { month: currentMonth }} onFinish={onSave}>
				<Form.Item label='Môn học' name='subjectId' rules={[{ required: true, message: 'Chọn môn học!' }]}>
					<Select placeholder='Chọn môn học'>
						{subjects.map((s) => (
							<Select.Option key={s.id} value={s.id}>
								{s.name}
							</Select.Option>
						))}
					</Select>
				</Form.Item>
				<Form.Item label='Tháng' name='month' rules={[{ required: true, message: 'Chọn tháng!' }]}>
					<Input type='month' />
				</Form.Item>
				<Form.Item
					label='Mục tiêu thời lượng (phút)'
					name='targetMinutes'
					rules={[{ required: true, message: 'Nhập mục tiêu!' }]}
				>
					<InputNumber min={1} style={{ width: '100%' }} placeholder='Ví dụ: 600 phút/tháng' />
				</Form.Item>
				<div style={{ textAlign: 'right' }}>
					<Space>
						<Button onClick={onCancel}>Hủy</Button>
						<Button type='primary' htmlType='submit'>
							{editingGoal ? 'Lưu' : 'Thêm'}
						</Button>
					</Space>
				</div>
			</Form>
		</Modal>
	);
};

export default GoalModal;
