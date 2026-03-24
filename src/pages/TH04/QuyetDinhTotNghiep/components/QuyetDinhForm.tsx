import React from 'react';
import { Form, Input, DatePicker, Select } from 'antd';
import moment from 'moment';
import type { QuyetDinhFormValues, SoVanBangForSelect } from '../types';

interface QuyetDinhFormProps {
	form: ReturnType<typeof Form.useForm>[0];
	initialValues?: Partial<QuyetDinhFormValues>;
	soVanBangList: SoVanBangForSelect[];
}

const QuyetDinhForm: React.FC<QuyetDinhFormProps> = ({ form, initialValues, soVanBangList }) => {
	React.useEffect(() => {
		if (initialValues) {
			form.setFieldsValue({
				...initialValues,
				ngayBanHanh: initialValues.ngayBanHanh ? moment(initialValues.ngayBanHanh) : null,
			});
		}
	}, [form, initialValues]);

	return (
		<Form form={form} layout='vertical'>
			<Form.Item name='soQuyetDinh' label='Số quyết định' rules={[{ required: true, message: 'Vui lòng nhập số QĐ' }]}>
				<Input placeholder='VD: 1234/QĐ-ĐHCN' />
			</Form.Item>
			<Form.Item name='ngayBanHanh' label='Ngày ban hành' rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
				<DatePicker style={{ width: '100%' }} format='YYYY-MM-DD' />
			</Form.Item>
			<Form.Item name='trichYeu' label='Trích yếu' rules={[{ required: true, message: 'Vui lòng nhập trích yếu' }]}>
				<Input.TextArea rows={3} placeholder='VD: Quyết định công nhận tốt nghiệp đợt 1 năm 2024' />
			</Form.Item>
			<Form.Item
				name='soVanBangId'
				label='Sổ văn bằng'
				rules={[{ required: true, message: 'Vui lòng chọn sổ văn bằng' }]}
			>
				<Select placeholder='Chọn sổ văn bằng'>
					{soVanBangList.map((so) => (
						<Select.Option key={so.id} value={so.id}>
							Năm {so.nam} - {so.trangThai}
						</Select.Option>
					))}
				</Select>
			</Form.Item>
		</Form>
	);
};

export default QuyetDinhForm;
