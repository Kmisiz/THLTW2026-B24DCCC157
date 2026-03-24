import React, { useState, useEffect } from 'react';
import { Form, Card, Row, Col, Statistic, message, Alert } from 'antd';
import type { SearchResultItem, ThuocTinhDisplay } from './types';
import { TraCuuForm, TraCuuTable } from './components';
import { traCuuVanBangService, thuocTinhService } from '@/models/TH04';
import type { TraCuuParams } from '@/models/TH04/types';

const TraCuuVanBang: React.FC = () => {
	const [form] = Form.useForm();
	const [results, setResults] = useState<SearchResultItem[]>([]);
	const [searched, setSearched] = useState(false);
	const [thuocTinhList, setThuocTinhList] = useState<ThuocTinhDisplay[]>([]);
	const [totalLuotTraCuu, setTotalLuotTraCuu] = useState(0);

	useEffect(() => {
		const list = thuocTinhService.getAll().map((tt) => ({
			id: tt.id,
			tenThuocTinh: tt.tenThuocTinh,
			kieuDuLieu: tt.kieuDuLieu,
		}));
		setThuocTinhList(list);
	}, []);

	const handleSearch = async () => {
		try {
			const values = await form.validateFields();
			const params: TraCuuParams = {};

			let countParams = 0;
			if (values.soHieuVanBang) {
				params.soHieuVanBang = values.soHieuVanBang;
				countParams++;
			}
			if (values.soVaoSo) {
				params.soVaoSo = String(values.soVaoSo);
				countParams++;
			}
			if (values.maSinhVien) {
				params.maSinhVien = values.maSinhVien;
				countParams++;
			}
			if (values.hoTen) {
				params.hoTen = values.hoTen;
				countParams++;
			}
			if (values.ngaySinh) {
				params.ngaySinh = values.ngaySinh;
				countParams++;
			}

			if (countParams < 2) {
				message.warning('Vui lòng nhập ít nhất 2 thông tin để tra cứu');
				return;
			}

			const searchResults = traCuuVanBangService.search(params);
			const mappedResults: SearchResultItem[] = searchResults.map((r) => ({
				...r.thongTinVanBang,
				soQuyetDinh: r.quyetDinh.soQuyetDinh,
				trichYeu: r.quyetDinh.trichYeu,
				ngayBanHanh: r.quyetDinh.ngayBanHanh,
				namVanBang: r.soVanBang.nam,
			}));

			setResults(mappedResults);
			setSearched(true);

			const total = searchResults.reduce((sum, r) => sum + r.quyetDinh.luotTraCuu, 0);
			setTotalLuotTraCuu(total);

			if (mappedResults.length === 0) {
				message.info('Không tìm thấy văn bằng nào phù hợp');
			} else {
				message.success(`Tìm thấy ${mappedResults.length} văn bằng`);
			}
		} catch {
			message.error('Vui lòng điền thông tin tra cứu');
		}
	};

	const handleReset = () => {
		form.resetFields();
		setResults([]);
		setSearched(false);
	};

	return (
		<div>
			<Card title='Tra cứu văn bằng tốt nghiệp' style={{ marginBottom: 24 }}>
				<Alert
					message='Hướng dẫn tra cứu'
					description='Nhập ít nhất 2 thông tin bên dưới để tra cứu văn bằng. Thông tin càng chính xác, kết quả càng nhanh.'
					type='info'
					showIcon
					style={{ marginBottom: 16 }}
				/>
				<TraCuuForm form={form} onSearch={handleSearch} onReset={handleReset} />
			</Card>

			{searched && (
				<>
					<Row gutter={16} style={{ marginBottom: 24 }}>
						<Col xs={24} sm={12} md={8}>
							<Card>
								<Statistic title='Số văn bằng tìm thấy' value={results.length} valueStyle={{ color: '#3f8600' }} />
							</Card>
						</Col>
						<Col xs={24} sm={12} md={8}>
							<Card>
								<Statistic
									title='Tổng lượt tra cứu (kết quả)'
									value={totalLuotTraCuu}
									valueStyle={{ color: '#cf1322' }}
								/>
							</Card>
						</Col>
					</Row>

					<Card title='Kết quả tra cứu'>
						<TraCuuTable data={results} thuocTinhList={thuocTinhList} />
					</Card>
				</>
			)}
		</div>
	);
};

export default TraCuuVanBang;
