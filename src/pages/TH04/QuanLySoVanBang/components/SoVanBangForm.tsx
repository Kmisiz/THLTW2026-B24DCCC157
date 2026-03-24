import React from 'react';
import { Form, Input, InputNumber } from 'antd';
import type { SoVanBangFormValues } from '../types';

interface SoVanBangFormProps {
	form: ReturnType<typeof Form.useForm>[0];
	initialValues?: Partial<SoVanBangFormValues>;
}

const SoVanBangForm: React.FC<SoVanBangFormProps> = ({ form, initialValues }) => {
	React.useEffect(() => {
		if (initialValues) {
			form.setFieldsValue(initialValues);
		}
	}, [form, initialValues]);

	return (
		<Form form={form} layout='vertical'>
			<Form.Item name='nam' label='Năm' rules={[{ required: true, message: 'Vui lòng nhập năm' }]}>
				<InputNumber min={2000} max={2100} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='ngayMoSo' label='Ngày mở sổ' rules={[{ required: true, message: 'Vui lòng chọn ngày mở sổ' }]}>
				<Input type='date' />
			</Form.Item>
			<Form.Item name='ghiChu' label='Ghi chú'>
				<Input.TextArea rows={3} />
			</Form.Item>
		</Form>
	);
};

export default SoVanBangForm;
