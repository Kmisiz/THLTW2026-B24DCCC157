export interface SoVanBangProps {
	id: string;
	nam: number;
	ngayMoSo: string;
	ngayDongSo?: string;
	soVaoSoHienTai: number;
	trangThai: 'Mở' | 'Đóng';
	ghiChu?: string;
}

export interface SoVanBangFormValues {
	nam: number;
	ngayMoSo: string;
	ghiChu?: string;
}
