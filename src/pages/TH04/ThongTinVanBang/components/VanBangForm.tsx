import React from 'react';
import { Form, Input, Select, InputNumber, Row, Col } from 'antd';
import type { ThongTinVanBangFormValues, QuyetDinhForSelect, ThuocTinhDisplay } from '../types';

interface VanBangFormProps {
	form: ReturnType<typeof Form.useForm>[0];
	initialValues?: Partial<ThongTinVanBangFormValues>;
	quyetDinhList: QuyetDinhForSelect[];
	thuocTinhList: ThuocTinhDisplay[];
}

const VanBangForm: React.FC<VanBangFormProps> = ({ form, initialValues, quyetDinhList, thuocTinhList }) => {
	React.useEffect(() => {
		if (initialValues) {
			form.setFieldsValue(initialValues);
		}
	}, [form, initialValues]);

	const renderDynamicField = (tt: ThuocTinhDisplay) => {
		const rules = tt.batBuoc ? [{ required: true, message: `Vui lòng nhập ${tt.tenThuocTinh}` }] : [];

		switch (tt.kieuDuLieu) {
			case 'Number':
				return (
					<Form.Item key={tt.id} name={tt.id} label={tt.tenThuocTinh} rules={rules}>
						<InputNumber style={{ width: '100%' }} placeholder={`Nhập ${tt.tenThuocTinh}`} />
					</Form.Item>
				);
			case 'Date':
				return (
					<Form.Item key={tt.id} name={tt.id} label={tt.tenThuocTinh} rules={rules}>
						<Input type='date' />
					</Form.Item>
				);
			default:
				return (
					<Form.Item key={tt.id} name={tt.id} label={tt.tenThuocTinh} rules={rules}>
						<Input placeholder={`Nhập ${tt.tenThuocTinh}`} />
					</Form.Item>
				);
		}
	};

	return (
		<Form form={form} layout='vertical'>
			<Row gutter={16}>
				<Col span={12}>
					<Form.Item
						name='soHieuVanBang'
						label='Số hiệu văn bằng'
						rules={[{ required: true, message: 'Vui lòng nhập số hiệu VB' }]}
					>
						<Input placeholder='VD: ABC123456' />
					</Form.Item>
				</Col>
				<Col span={12}>
					<Form.Item
						name='quyetDinhId'
						label='Quyết định tốt nghiệp'
						rules={[{ required: true, message: 'Vui lòng chọn QĐ' }]}
					>
						<Select placeholder='Chọn quyết định'>
							{quyetDinhList.map((qd) => (
								<Select.Option key={qd.id} value={qd.id}>
									{qd.soQuyetDinh} - {qd.trichYeu}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={16}>
				<Col span={12}>
					<Form.Item
						name='maSinhVien'
						label='Mã sinh viên'
						rules={[{ required: true, message: 'Vui lòng nhập mã SV' }]}
					>
						<Input placeholder='VD: B24DCCC157' />
					</Form.Item>
				</Col>
				<Col span={12}>
					<Form.Item name='ngaySinh' label='Ngày sinh' rules={[{ required: true, message: 'Vui lòng nhập ngày sinh' }]}>
						<Input type='date' />
					</Form.Item>
				</Col>
			</Row>
			<Form.Item name='hoTen' label='Họ tên' rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
				<Input placeholder='VD: Nguyễn Văn A' />
			</Form.Item>

			{thuocTinhList.length > 0 && (
				<>
					<hr style={{ margin: '16px 0', border: 'none', borderTop: '1px solid #f0f0f0' }} />
					<h4>Thông tin bổ sung</h4>
					<Row gutter={16}>
						{thuocTinhList.map((tt) => (
							<Col key={tt.id} span={12}>
								{renderDynamicField(tt)}
							</Col>
						))}
					</Row>
				</>
			)}
		</Form>
	);
};

export default VanBangForm;
