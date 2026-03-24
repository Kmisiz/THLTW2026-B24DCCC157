import React from 'react';
import { Form, Input, Select, Switch, InputNumber } from 'antd';
import type { ThuocTinhFormValues } from '../types';

interface ThuocTinhFormProps {
	form: ReturnType<typeof Form.useForm>[0];
	initialValues?: Partial<ThuocTinhFormValues>;
}

const ThuocTinhForm: React.FC<ThuocTinhFormProps> = ({ form, initialValues }) => {
	React.useEffect(() => {
		if (initialValues) {
			form.setFieldsValue(initialValues);
		}
	}, [form, initialValues]);

	return (
		<Form form={form} layout='vertical'>
			<Form.Item
				name='tenThuocTinh'
				label='Tên thuộc tính'
				rules={[{ required: true, message: 'Vui lòng nhập tên thuộc tính' }]}
			>
				<Input placeholder='VD: Dân tộc, Nơi sinh, Điểm TB' />
			</Form.Item>
			<Form.Item
				name='kieuDuLieu'
				label='Kiểu dữ liệu'
				rules={[{ required: true, message: 'Vui lòng chọn kiểu dữ liệu' }]}
			>
				<Select placeholder='Chọn kiểu dữ liệu'>
					<Select.Option value='String'>String (Chuỗi)</Select.Option>
					<Select.Option value='Number'>Number (Số)</Select.Option>
					<Select.Option value='Date'>Date (Ngày)</Select.Option>
				</Select>
			</Form.Item>
			<Form.Item name='thuTu' label='Thứ tự hiển thị' rules={[{ required: true, message: 'Vui lòng nhập thứ tự' }]}>
				<InputNumber min={1} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='batBuoc' label='Bắt buộc nhập' valuePropName='checked'>
				<Switch checkedChildren='Có' unCheckedChildren='Không' />
			</Form.Item>
			<Form.Item name='ghiChu' label='Ghi chú'>
				<Input.TextArea rows={2} placeholder='Mô tả thêm về thuộc tính...' />
			</Form.Item>
		</Form>
	);
};

export default ThuocTinhForm;
