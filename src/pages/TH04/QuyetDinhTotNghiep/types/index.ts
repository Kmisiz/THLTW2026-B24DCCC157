export interface QuyetDinhTotNghiepProps {
	id: string;
	soQuyetDinh: string;
	ngayBanHanh: string;
	trichYeu: string;
	soVanBangId: string;
	soLuongSinhVien: number;
	luotTraCuu: number;
}

export interface QuyetDinhFormValues {
	soQuyetDinh: string;
	ngayBanHanh: string;
	trichYeu: string;
	soVanBangId: string;
}

export interface SoVanBangForSelect {
	id: string;
	nam: number;
	trangThai: string;
}
