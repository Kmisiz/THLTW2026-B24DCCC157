export interface TraCuuFormValues {
	soHieuVanBang?: string;
	soVaoSo?: number;
	maSinhVien?: string;
	hoTen?: string;
	ngaySinh?: string;
}

export interface SearchResultItem {
	id: string;
	soVaoSo: number;
	soHieuVanBang: string;
	maSinhVien: string;
	hoTen: string;
	ngaySinh: string;
	quyetDinhId: string;
	soQuyetDinh: string;
	trichYeu: string;
	ngayBanHanh: string;
	namVanBang: number;
	[key: string]: string | number | undefined;
}

export interface ThuocTinhDisplay {
	id: string;
	tenThuocTinh: string;
	kieuDuLieu: 'String' | 'Number' | 'Date';
}
