import { Modal } from 'antd';
import type { CauHoi, DeThi, KhoiKienThuc, MonHoc } from '../types';

interface KhoiKienThucModalProps {
	open: boolean;
	editing: KhoiKienThuc | null;
	onCancel: () => void;
	form: any;
	children: React.ReactNode;
}

export const KhoiKienThucModal = ({ open, editing, onCancel, form, children }: KhoiKienThucModalProps) => (
	<Modal
		title={editing ? 'Sửa khối kiến thức' : 'Thêm khối kiến thức'}
		visible={open}
		onCancel={onCancel}
		footer={null}
	>
		{children}
	</Modal>
);

interface MonHocModalProps {
	open: boolean;
	editing: MonHoc | null;
	khoiKienThuc: KhoiKienThuc[];
	onCancel: () => void;
	form: any;
	children: React.ReactNode;
}

export const MonHocModal = ({ open, editing, khoiKienThuc, onCancel, form, children }: MonHocModalProps) => (
	<Modal title={editing ? 'Sửa môn học' : 'Thêm môn học'} visible={open} onCancel={onCancel} footer={null}>
		{children}
	</Modal>
);

interface CauHoiModalProps {
	open: boolean;
	editing: CauHoi | null;
	monHoc: MonHoc[];
	onCancel: () => void;
	form: any;
	children: React.ReactNode;
}

export const CauHoiModal = ({ open, editing, monHoc, onCancel, form, children }: CauHoiModalProps) => (
	<Modal title={editing ? 'Sửa câu hỏi' : 'Thêm câu hỏi'} visible={open} onCancel={onCancel} footer={null} width={700}>
		{children}
	</Modal>
);

interface DeThiModalProps {
	open: boolean;
	editing: DeThi | null;
	cauHoi: CauHoi[];
	onCancel: () => void;
	form: any;
	children: React.ReactNode;
}

export const DeThiModal = ({ open, editing, cauHoi, onCancel, form, children }: DeThiModalProps) => (
	<Modal title={editing ? 'Sửa đề thi' : 'Tạo đề thi'} visible={open} onCancel={onCancel} footer={null} width={700}>
		{children}
	</Modal>
);
