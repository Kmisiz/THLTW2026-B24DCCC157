import React from 'react';
import { Row, Col, Divider } from 'antd';
import type { ThongTinVanBangProps, QuyetDinhForSelect, ThuocTinhDisplay } from '../types';
import { soVanBangService } from '../../../../models/TH04';

interface VanBangDetailProps {
	record: ThongTinVanBangProps;
	quyetDinhList: QuyetDinhForSelect[];
	thuocTinhList: ThuocTinhDisplay[];
}

const VanBangDetail: React.FC<VanBangDetailProps> = ({ record, quyetDinhList, thuocTinhList }) => {
	const getQuyetDinhInfo = (id: string) => {
		const qd = quyetDinhList.find((q) => q.id === id);
		return qd ? `${qd.soQuyetDinh} - ${qd.trichYeu}` : '-';
	};

	const getSoVanBangInfo = (qdId: string) => {
		const qd = quyetDinhList.find((q) => q.id === qdId);
		if (!qd) return '-';
		const so = soVanBangService.getById(qd.soVanBangId);
		return so ? `Năm ${so.nam}` : '-';
	};

	return (
		<div>
			<Row gutter={[16, 8]}>
				<Col span={12}>
					<p>
						<strong>Số vào sổ:</strong> {record.soVaoSo}
					</p>
					<p>
						<strong>Số hiệu VB:</strong> {record.soHieuVanBang}
					</p>
					<p>
						<strong>Mã SV:</strong> {record.maSinhVien}
					</p>
					<p>
						<strong>Họ tên:</strong> {record.hoTen}
					</p>
					<p>
						<strong>Ngày sinh:</strong> {record.ngaySinh}
					</p>
				</Col>
				<Col span={12}>
					<p>
						<strong>Quyết định:</strong> {getQuyetDinhInfo(record.quyetDinhId)}
					</p>
					<p>
						<strong>Sổ văn bằng:</strong> {getSoVanBangInfo(record.quyetDinhId)}
					</p>
				</Col>
			</Row>
			{thuocTinhList.length > 0 && (
				<>
					<Divider />
					<h4>Thông tin bổ sung:</h4>
					<Row gutter={[16, 8]}>
						{thuocTinhList.map((tt) => (
							<Col key={tt.id} span={12}>
								<p>
									<strong>{tt.tenThuocTinh}:</strong> {(record as Record<string, unknown>)[tt.id] || '-'}
								</p>
							</Col>
						))}
					</Row>
				</>
			)}
		</div>
	);
};

export default VanBangDetail;
