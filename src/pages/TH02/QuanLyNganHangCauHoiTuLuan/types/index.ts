export type KhoiKienThuc = {
	id: string;
	ten: string;
	moTa: string;
};

export type MonHoc = {
	id: string;
	ma: string;
	ten: string;
	khoiKienThucId: string;
};

export type CauHoi = {
	id: string;
	ma: string;
	cauHoi: string;
	monHocId: string;
	dapAn: string;
	doKho: 'de' | 'trungbinh' | 'kho';
};

export type DeThi = {
	id: string;
	ten: string;
	ngayTao: string;
	soCauHoi: number;
	cauHoiIds: string[];
};

export const STORAGE_KEYS = {
	KHOI_KIEN_THUC: 'khoi_kien_thuc',
	MON_HOC: 'mon_hoc',
	CAU_HOI: 'cau_hoi',
	DE_THI: 'de_thi',
};
