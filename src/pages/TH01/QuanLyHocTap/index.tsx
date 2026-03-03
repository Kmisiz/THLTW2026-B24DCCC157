import { Button, Card, message, Table, Tabs, Typography } from 'antd';
import { useEffect, useState } from 'react';
import type { Subject, StudySession, MonthlyGoal } from './types';
import { SUBJECTS_KEY, SESSIONS_KEY, GOALS_KEY, defaultSubjects } from './constants';
import { subjectColumns, sessionColumns, goalColumns } from './columns';
import { SubjectModal, SessionModal, GoalModal } from './components';

const { Title } = Typography;

const QuanLyHocTap = () => {
	const [messageApi, contextHolder] = message.useMessage();
	const [subjects, setSubjects] = useState<Subject[]>([]);
	const [sessions, setSessions] = useState<StudySession[]>([]);
	const [goals, setGoals] = useState<MonthlyGoal[]>([]);

	const [subjectModal, setSubjectModal] = useState(false);
	const [sessionModal, setSessionModal] = useState(false);
	const [goalModal, setGoalModal] = useState(false);

	const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
	const [editingSession, setEditingSession] = useState<StudySession | null>(null);
	const [editingGoal, setEditingGoal] = useState<MonthlyGoal | null>(null);

	useEffect(() => {
		const savedSubjects = localStorage.getItem(SUBJECTS_KEY);
		if (savedSubjects) {
			setSubjects(JSON.parse(savedSubjects));
		} else {
			setSubjects(defaultSubjects);
			localStorage.setItem(SUBJECTS_KEY, JSON.stringify(defaultSubjects));
		}

		const savedSessions = localStorage.getItem(SESSIONS_KEY);
		if (savedSessions) setSessions(JSON.parse(savedSessions));

		const savedGoals = localStorage.getItem(GOALS_KEY);
		if (savedGoals) setGoals(JSON.parse(savedGoals));
	}, []);

	const saveSubjects = (data: Subject[]) => {
		setSubjects(data);
		localStorage.setItem(SUBJECTS_KEY, JSON.stringify(data));
	};

	const saveSessions = (data: StudySession[]) => {
		setSessions(data);
		localStorage.setItem(SESSIONS_KEY, JSON.stringify(data));
	};

	const saveGoals = (data: MonthlyGoal[]) => {
		setGoals(data);
		localStorage.setItem(GOALS_KEY, JSON.stringify(data));
	};

	const getSubjectName = (id: string) => {
		return subjects.find((s) => s.id === id)?.name || 'N/A';
	};

	const currentMonth = new Date().toISOString().slice(0, 7);

	const handleAddSubject = () => {
		setEditingSubject(null);
		setSubjectModal(true);
	};

	const handleEditSubject = (record: Subject) => {
		setEditingSubject(record);
		setSubjectModal(true);
	};

	const handleDeleteSubject = (record: Subject) => {
		const newData = subjects.filter((s) => s.id !== record.id);
		saveSubjects(newData);
		saveSessions(sessions.filter((s) => s.subjectId !== record.id));
		saveGoals(goals.filter((g) => g.subjectId !== record.id));
		messageApi.success('Xóa môn học thành công!');
	};

	const handleSaveSubject = (values: Omit<Subject, 'id'>) => {
		if (editingSubject) {
			const newData = subjects.map((s) => (s.id === editingSubject.id ? { ...s, ...values } : s));
			saveSubjects(newData);
			messageApi.success('Cập nhật môn học thành công!');
		} else {
			const newSubject: Subject = { ...values, id: Date.now().toString() };
			saveSubjects([...subjects, newSubject]);
			messageApi.success('Thêm môn học thành công!');
		}
		setSubjectModal(false);
	};

	const handleAddSession = () => {
		setEditingSession(null);
		setSessionModal(true);
	};

	const handleEditSession = (record: StudySession) => {
		setEditingSession(record);
		setSessionModal(true);
	};

	const handleDeleteSession = (record: StudySession) => {
		const newData = sessions.filter((s) => s.id !== record.id);
		saveSessions(newData);
		messageApi.success('Xóa lịch học thành công!');
	};

	const handleSaveSession = (values: Omit<StudySession, 'id'>) => {
		if (editingSession) {
			const newData = sessions.map((s) => (s.id === editingSession.id ? { ...s, ...values } : s));
			saveSessions(newData);
			messageApi.success('Cập nhật lịch học thành công!');
		} else {
			const newSession: StudySession = { ...values, id: Date.now().toString() };
			saveSessions([...sessions, newSession]);
			messageApi.success('Thêm lịch học thành công!');
		}
		setSessionModal(false);
	};

	const handleAddGoal = () => {
		setEditingGoal(null);
		setGoalModal(true);
	};

	const handleEditGoal = (record: MonthlyGoal) => {
		setEditingGoal(record);
		setGoalModal(true);
	};

	const handleDeleteGoal = (record: MonthlyGoal) => {
		const newData = goals.filter((g) => g.id !== record.id);
		saveGoals(newData);
		messageApi.success('Xóa mục tiêu thành công!');
	};

	const handleSaveGoal = (values: Omit<MonthlyGoal, 'id'>) => {
		if (editingGoal) {
			const newData = goals.map((g) => (g.id === editingGoal.id ? { ...g, ...values } : g));
			saveGoals(newData);
			messageApi.success('Cập nhật mục tiêu thành công!');
		} else {
			const newGoal: MonthlyGoal = { ...values, id: Date.now().toString() };
			saveGoals([...goals, newGoal]);
			messageApi.success('Thêm mục tiêu thành công!');
		}
		setGoalModal(false);
	};

	const calculateProgress = (goal: MonthlyGoal) => {
		const monthSessions = sessions.filter((s) => s.subjectId === goal.subjectId && s.date.startsWith(goal.month));
		const totalMinutes = monthSessions.reduce((sum, s) => sum + s.duration, 0);
		const percentage = Math.min((totalMinutes / goal.targetMinutes) * 100, 100);
		return { totalMinutes, percentage };
	};

	return (
		<div style={{ padding: 16 }}>
			{contextHolder}
			<Title level={3} style={{ marginBottom: 16 }}>
				Quản Lý Học Tập
			</Title>

			<Tabs defaultActiveKey='subjects'>
				<Tabs.TabPane tab='Danh mục môn học' key='subjects'>
					<Card
						extra={
							<Button type='primary' onClick={handleAddSubject}>
								Thêm môn học
							</Button>
						}
					>
						<Table
							columns={subjectColumns(handleEditSubject, handleDeleteSubject)}
							dataSource={subjects}
							rowKey='id'
							pagination={{ pageSize: 5 }}
						/>
					</Card>
				</Tabs.TabPane>

				<Tabs.TabPane tab='Tiến độ học tập' key='sessions'>
					<Card
						extra={
							<Button type='primary' onClick={handleAddSession}>
								Thêm lịch học
							</Button>
						}
					>
						<Table
							columns={sessionColumns(getSubjectName, handleEditSession, handleDeleteSession)}
							dataSource={sessions}
							rowKey='id'
							pagination={{ pageSize: 10 }}
						/>
					</Card>
				</Tabs.TabPane>

				<Tabs.TabPane tab='Mục tiêu hàng tháng' key='goals'>
					<Card
						extra={
							<Button type='primary' onClick={handleAddGoal}>
								Thêm mục tiêu
							</Button>
						}
					>
						<Table
							columns={goalColumns(getSubjectName, calculateProgress, handleEditGoal, handleDeleteGoal)}
							dataSource={goals}
							rowKey='id'
							pagination={{ pageSize: 10 }}
						/>
					</Card>
				</Tabs.TabPane>
			</Tabs>

			<SubjectModal
				visible={subjectModal}
				editingSubject={editingSubject}
				onCancel={() => setSubjectModal(false)}
				onSave={handleSaveSubject}
			/>

			<SessionModal
				visible={sessionModal}
				editingSession={editingSession}
				subjects={subjects}
				onCancel={() => setSessionModal(false)}
				onSave={handleSaveSession}
			/>

			<GoalModal
				visible={goalModal}
				editingGoal={editingGoal}
				subjects={subjects}
				currentMonth={currentMonth}
				onCancel={() => setGoalModal(false)}
				onSave={handleSaveGoal}
			/>
		</div>
	);
};

export default QuanLyHocTap;
