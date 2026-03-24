export type KieuDuLieu = 'String' | 'Number' | 'Date';

export interface ThuocTinhBieuMauProps {
	id: string;
	tenThuocTinh: string;
	kieuDuLieu: KieuDuLieu;
	thuTu: number;
	batBuoc: boolean;
	ghiChu?: string;
}

export interface ThuocTinhFormValues {
	tenThuocTinh: string;
	kieuDuLieu: KieuDuLieu;
	thuTu: number;
	batBuoc: boolean;
	ghiChu?: string;
}
