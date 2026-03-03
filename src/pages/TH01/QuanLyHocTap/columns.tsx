import { Button, Progress, Space, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { MonthlyGoal, StudySession, Subject } from './types';

export const subjectColumns = (
	handleEdit: (record: Subject) => void,
	handleDelete: (record: Subject) => void,
): ColumnsType<Subject> => [
	{ title: 'STT', render: (_, __, i) => i + 1, width: 60 },
	{ title: 'Tên môn học', dataIndex: 'name', key: 'name' },
	{
		title: 'Thao tác',
		key: 'action',
		align: 'center' as const,
		render: (_, record) => (
			<Space>
				<Button type='primary' size='small' onClick={() => handleEdit(record)}>
					Sửa
				</Button>
				<Button danger size='small' onClick={() => handleDelete(record)}>
					Xóa
				</Button>
			</Space>
		),
	},
];

export const sessionColumns = (
	getSubjectName: (id: string) => string,
	handleEdit: (record: StudySession) => void,
	handleDelete: (record: StudySession) => void,
): ColumnsType<StudySession> => [
	{ title: 'STT', render: (_, __, i) => i + 1, width: 60 },
	{ title: 'Môn học', dataIndex: 'subjectId', render: (id) => getSubjectName(id) },
	{ title: 'Ngày', dataIndex: 'date', key: 'date' },
	{ title: 'Giờ', dataIndex: 'time', key: 'time' },
	{ title: 'Thời lượng (phút)', dataIndex: 'duration', key: 'duration' },
	{ title: 'Nội dung', dataIndex: 'content', key: 'content', ellipsis: true },
	{ title: 'Ghi chú', dataIndex: 'notes', key: 'notes', ellipsis: true },
	{
		title: 'Thao tác',
		key: 'action',
		align: 'center' as const,
		width: 120,
		render: (_, record) => (
			<Space>
				<Button type='primary' size='small' onClick={() => handleEdit(record)}>
					Sửa
				</Button>
				<Button danger size='small' onClick={() => handleDelete(record)}>
					Xóa
				</Button>
			</Space>
		),
	},
];

export const goalColumns = (
	getSubjectName: (id: string) => string,
	calculateProgress: (goal: MonthlyGoal) => { totalMinutes: number; percentage: number },
	handleEdit: (record: MonthlyGoal) => void,
	handleDelete: (record: MonthlyGoal) => void,
): ColumnsType<MonthlyGoal> => [
	{ title: 'STT', render: (_, __, i) => i + 1, width: 60 },
	{ title: 'Môn học', dataIndex: 'subjectId', render: (id) => getSubjectName(id) },
	{ title: 'Tháng', dataIndex: 'month', key: 'month' },
	{ title: 'Mục tiêu (phút)', dataIndex: 'targetMinutes', key: 'targetMinutes' },
	{
		title: 'Đã học (phút)',
		key: 'achieved',
		render: (_, record) => calculateProgress(record).totalMinutes,
	},
	{
		title: 'Tiến độ',
		key: 'progress',
		render: (_, record) => {
			const { percentage } = calculateProgress(record);
			return (
				<Progress percent={Math.round(percentage)} size='small' status={percentage >= 100 ? 'success' : 'active'} />
			);
		},
	},
	{
		title: 'Trạng thái',
		key: 'status',
		render: (_, record) => {
			const { percentage } = calculateProgress(record);
			return (
				<Tag color={percentage >= 100 ? 'success' : 'warning'}>{percentage >= 100 ? 'Hoàn thành' : 'Chưa đạt'}</Tag>
			);
		},
	},
	{
		title: 'Thao tác',
		key: 'action',
		align: 'center' as const,
		width: 120,
		render: (_, record) => (
			<Space>
				<Button type='primary' size='small' onClick={() => handleEdit(record)}>
					Sửa
				</Button>
				<Button danger size='small' onClick={() => handleDelete(record)}>
					Xóa
				</Button>
			</Space>
		),
	},
];
