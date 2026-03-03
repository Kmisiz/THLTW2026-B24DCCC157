import { Button, Form, Input, Modal, Space } from 'antd';
import type { Subject } from '../types';

interface SubjectModalProps {
	visible: boolean;
	editingSubject: Subject | null;
	onCancel: () => void;
	onSave: (values: Omit<Subject, 'id'>) => void;
}

const SubjectModal = ({ visible, editingSubject, onCancel, onSave }: SubjectModalProps) => {
	const [form] = Form.useForm();

	return (
		<Modal title={editingSubject ? 'Sửa môn học' : 'Thêm môn học'} visible={visible} onCancel={onCancel} footer={null}>
			<Form form={form} layout='vertical' initialValues={editingSubject || undefined} onFinish={onSave}>
				<Form.Item label='Tên môn học' name='name' rules={[{ required: true, message: 'Nhập tên môn học!' }]}>
					<Input placeholder='Nhập tên môn học' />
				</Form.Item>
				<div style={{ textAlign: 'right' }}>
					<Space>
						<Button onClick={onCancel}>Hủy</Button>
						<Button type='primary' htmlType='submit'>
							{editingSubject ? 'Lưu' : 'Thêm'}
						</Button>
					</Space>
				</div>
			</Form>
		</Modal>
	);
};

export default SubjectModal;
