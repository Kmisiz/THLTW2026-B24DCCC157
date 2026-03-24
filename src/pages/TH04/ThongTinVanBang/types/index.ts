export interface ThongTinVanBangProps {
	id: string;
	soVaoSo: number;
	soHieuVanBang: string;
	maSinhVien: string;
	hoTen: string;
	ngaySinh: string;
	quyetDinhId: string;
	[key: string]: string | number;
}

export interface ThongTinVanBangFormValues {
	soHieuVanBang: string;
	maSinhVien: string;
	hoTen: string;
	ngaySinh: string;
	quyetDinhId: string;
	[key: string]: string | number | undefined;
}

export interface QuyetDinhForSelect {
	id: string;
	soQuyetDinh: string;
	trichYeu: string;
	soVanBangId: string;
}

export interface ThuocTinhDisplay {
	id: string;
	tenThuocTinh: string;
	kieuDuLieu: 'String' | 'Number' | 'Date';
	batBuoc: boolean;
	thuTu: number;
}
