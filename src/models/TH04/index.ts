import type { ThuocTinhBieuMauProps } from '@/pages/TH04/CauHinhThuocTinhBieuMau/types';
import type { SoVanBangProps } from '@/pages/TH04/QuanLySoVanBang/types';
import type { QuyetDinhTotNghiepProps } from '@/pages/TH04/QuyetDinhTotNghiep/types';
import type { ThongTinVanBangProps } from '@/pages/TH04/ThongTinVanBang/types';
import type { TraCuuFormValues } from '@/pages/TH04/TraCuuVanBang/types';

type SoVanBang = SoVanBangProps;
type QuyetDinhTotNghiep = QuyetDinhTotNghiepProps;
type ThuocTinhBieuMau = ThuocTinhBieuMauProps;
type ThongTinVanBang = ThongTinVanBangProps;
type TraCuuParams = TraCuuFormValues;

const getStorageKey = (key: string) => `TH04_${key}`;

const getData = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(getStorageKey(key));
  return data ? JSON.parse(data) : defaultValue;
};

const setData = <T>(key: string, data: T): void => {
  localStorage.setItem(getStorageKey(key), JSON.stringify(data));
};

export const soVanBangService = {
  getAll: (): SoVanBang[] => getData('SoVanBang', []),

  getById: (id: string): SoVanBang | undefined => {
    const list = soVanBangService.getAll();
    return list.find((item) => item.id === id);
  },

  getActive: (): SoVanBang | undefined => {
    const list = soVanBangService.getAll();
    return list.find((item) => item.trangThai === 'Mở');
  },

  create: (data: Omit<SoVanBang, 'id' | 'soVaoSoHienTai' | 'trangThai'>): SoVanBang => {
    const list = soVanBangService.getAll();
    list.forEach((so) => {
      if (so.trangThai === 'Mở') {
        so.trangThai = 'Đóng';
        so.ngayDongSo = new Date().toISOString();
      }
    });
    const newSo: SoVanBang = {
      ...data,
      id: `so_${Date.now()}`,
      soVaoSoHienTai: 1,
      trangThai: 'Mở',
    };
    list.push(newSo);
    setData('SoVanBang', list);
    return newSo;
  },

  update: (id: string, data: Partial<SoVanBang>): SoVanBang | undefined => {
    const list = soVanBangService.getAll();
    const index = list.findIndex((item) => item.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...data };
      setData('SoVanBang', list);
      return list[index];
    }
    return undefined;
  },

  delete: (id: string): boolean => {
    const list = soVanBangService.getAll();
    const filtered = list.filter((item) => item.id !== id);
    if (filtered.length !== list.length) {
      setData('SoVanBang', filtered);
      return true;
    }
    return false;
  },

  tangSoVaoSo: (id: string): number => {
    const list = soVanBangService.getAll();
    const index = list.findIndex((item) => item.id === id);
    if (index !== -1) {
      list[index].soVaoSoHienTai += 1;
      setData('SoVanBang', list);
      return list[index].soVaoSoHienTai;
    }
    return -1;
  },
};

export const quyetDinhService = {
  getAll: (): QuyetDinhTotNghiep[] => getData('QuyetDinh', []),

  getById: (id: string): QuyetDinhTotNghiep | undefined => {
    const list = quyetDinhService.getAll();
    return list.find((item) => item.id === id);
  },

  getBySoVanBangId: (soVanBangId: string): QuyetDinhTotNghiep[] => {
    const list = quyetDinhService.getAll();
    return list.filter((item) => item.soVanBangId === soVanBangId);
  },

  create: (data: Omit<QuyetDinhTotNghiep, 'id' | 'luotTraCuu' | 'soLuongSinhVien'>): QuyetDinhTotNghiep => {
    const list = quyetDinhService.getAll();
    const newQD: QuyetDinhTotNghiep = {
      ...data,
      id: `qd_${Date.now()}`,
      luotTraCuu: 0,
      soLuongSinhVien: 0,
    };
    list.push(newQD);
    setData('QuyetDinh', list);
    return newQD;
  },

  update: (id: string, data: Partial<QuyetDinhTotNghiep>): QuyetDinhTotNghiep | undefined => {
    const list = quyetDinhService.getAll();
    const index = list.findIndex((item) => item.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...data };
      setData('QuyetDinh', list);
      return list[index];
    }
    return undefined;
  },

  delete: (id: string): boolean => {
    const list = quyetDinhService.getAll();
    const filtered = list.filter((item) => item.id !== id);
    if (filtered.length !== list.length) {
      setData('QuyetDinh', filtered);
      return true;
    }
    return false;
  },

  tangLuotTraCuu: (id: string): void => {
    const list = quyetDinhService.getAll();
    const index = list.findIndex((item) => item.id === id);
    if (index !== -1) {
      list[index].luotTraCuu += 1;
      setData('QuyetDinh', list);
    }
  },

  tangSoLuongSinhVien: (id: string): void => {
    const list = quyetDinhService.getAll();
    const index = list.findIndex((item) => item.id === id);
    if (index !== -1) {
      list[index].soLuongSinhVien += 1;
      setData('QuyetDinh', list);
    }
  },
};

export const thuocTinhService = {
  getAll: (): ThuocTinhBieuMau[] => getData('ThuocTinhBieuMau', []),

  getById: (id: string): ThuocTinhBieuMau | undefined => {
    const list = thuocTinhService.getAll();
    return list.find((item) => item.id === id);
  },

  create: (data: Omit<ThuocTinhBieuMau, 'id'>): ThuocTinhBieuMau => {
    const list = thuocTinhService.getAll();
    const newTT: ThuocTinhBieuMau = {
      ...data,
      id: `tt_${Date.now()}`,
    };
    list.push(newTT);
    setData('ThuocTinhBieuMau', list);
    return newTT;
  },

  update: (id: string, data: Partial<ThuocTinhBieuMau>): ThuocTinhBieuMau | undefined => {
    const list = thuocTinhService.getAll();
    const index = list.findIndex((item) => item.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...data };
      setData('ThuocTinhBieuMau', list);
      return list[index];
    }
    return undefined;
  },

  delete: (id: string): boolean => {
    const list = thuocTinhService.getAll();
    const filtered = list.filter((item) => item.id !== id);
    if (filtered.length !== list.length) {
      setData('ThuocTinhBieuMau', filtered);
      return true;
    }
    return false;
  },
};

export const thongTinVanBangService = {
  getAll: (): ThongTinVanBang[] => getData('ThongTinVanBang', []),

  getById: (id: string): ThongTinVanBang | undefined => {
    const list = thongTinVanBangService.getAll();
    return list.find((item) => item.id === id);
  },

  getByQuyetDinhId: (quyetDinhId: string): ThongTinVanBang[] => {
    const list = thongTinVanBangService.getAll();
    return list.filter((item) => item.quyetDinhId === quyetDinhId);
  },

  create: (data: Omit<ThongTinVanBang, 'id' | 'soVaoSo'>): ThongTinVanBang => {
    const list = thongTinVanBangService.getAll();
    const quyetDinh = quyetDinhService.getById(String(data.quyetDinhId));
    if (!quyetDinh) throw new Error('Không tìm thấy quyết định');

    const soVanBang = soVanBangService.getById(quyetDinh.soVanBangId);
    if (!soVanBang) throw new Error('Không tìm thấy sổ văn bằng');

    const soVaoSo = soVanBangService.tangSoVaoSo(soVanBang.id);
    if (soVaoSo === -1) throw new Error('Không thể tạo số vào sổ');

    quyetDinhService.tangSoLuongSinhVien(String(data.quyetDinhId));

    const newVB: ThongTinVanBang = {
      id: `vb_${Date.now()}`,
      soVaoSo,
      soHieuVanBang: String(data.soHieuVanBang),
      maSinhVien: String(data.maSinhVien),
      hoTen: String(data.hoTen),
      ngaySinh: String(data.ngaySinh),
      quyetDinhId: String(data.quyetDinhId),
    };
    list.push(newVB);
    setData('ThongTinVanBang', list);
    return newVB;
  },

  update: (id: string, data: Partial<ThongTinVanBang>): ThongTinVanBang | undefined => {
    const list = thongTinVanBangService.getAll();
    const index = list.findIndex((item) => item.id === id);
    if (index !== -1) {
      const { soVaoSo, ...rest } = data;
      list[index] = { ...list[index], ...rest } as ThongTinVanBang;
      setData('ThongTinVanBang', list);
      return list[index];
    }
    return undefined;
  },

  delete: (id: string): boolean => {
    const list = thongTinVanBangService.getAll();
    const filtered = list.filter((item) => item.id !== id);
    if (filtered.length !== list.length) {
      setData('ThongTinVanBang', filtered);
      return true;
    }
    return false;
  },

  search: (params: TraCuuParams): ThongTinVanBang[] => {
    const list = thongTinVanBangService.getAll();
    return list.filter((item) => {
      if (params.soHieuVanBang && !item.soHieuVanBang.toLowerCase().includes(params.soHieuVanBang.toLowerCase())) {
        return false;
      }
      if (params.soVaoSo && item.soVaoSo !== params.soVaoSo) {
        return false;
      }
      if (params.maSinhVien && !item.maSinhVien.toLowerCase().includes(params.maSinhVien.toLowerCase())) {
        return false;
      }
      if (params.hoTen && !item.hoTen.toLowerCase().includes(params.hoTen.toLowerCase())) {
        return false;
      }
      if (params.ngaySinh && item.ngaySinh !== params.ngaySinh) {
        return false;
      }
      return true;
    });
  },
};

export const traCuuVanBangService = {
  search: (params: TraCuuParams) => {
    const results = thongTinVanBangService.search(params);
    return results
      .map((item) => {
        const quyetDinh = quyetDinhService.getById(item.quyetDinhId);
        if (quyetDinh) {
          quyetDinhService.tangLuotTraCuu(quyetDinh.id);
        }
        const soVanBang = quyetDinh ? soVanBangService.getById(quyetDinh.soVanBangId) : undefined;
        return {
          thongTinVanBang: item,
          quyetDinh: quyetDinh!,
          soVanBang: soVanBang!,
          cacThuocTinh: item,
        };
      })
      .filter((item) => item.quyetDinh && item.soVanBang);
  },
};
