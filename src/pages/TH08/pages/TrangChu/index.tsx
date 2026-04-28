import { AimOutlined, FireOutlined, ThunderboltOutlined, TrophyOutlined } from '@ant-design/icons';
import { Card, Col, Row, Statistic, Timeline, Typography } from 'antd';
import ColumnChart from '@/components/Chart/ColumnChart';
import LineChart from '@/components/Chart/LineChart';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import type { IWorkout, IHealthMetric, IGoal } from '../../types';
import { getWorkouts, getHealthMetrics, getGoals } from '../../utils/storage';
import './style.less';

const { Title, Text } = Typography;

const StatCard: React.FC<{
	title: string;
	value: number | string;
	suffix?: string;
	icon: React.ReactNode;
	color: string;
}> = ({ title, value, suffix, icon, color }) => (
	<Card className='stat-card'>
		<Statistic title={title} value={value} suffix={suffix} prefix={icon} valueStyle={{ color }} />
	</Card>
);

const TrangChu: React.FC<any> = () => {
	const [workouts, setWorkouts] = useState<IWorkout[]>([]);
	const [healthMetrics, setHealthMetrics] = useState<IHealthMetric[]>([]);
	const [goals, setGoals] = useState<IGoal[]>([]);

	useEffect(() => {
		setWorkouts(getWorkouts());
		setHealthMetrics(getHealthMetrics());
		setGoals(getGoals());
	}, []);

	const now = dayjs();
	const startOfMonth = now.startOf('month');
	const startOfWeek = now.startOf('week');

	const thisMonthWorkouts = workouts.filter((w) => dayjs(w.date).isAfter(startOfMonth.subtract(1, 'day')));
	const totalCaloriesBurned = thisMonthWorkouts.reduce(
		(sum: number, w: IWorkout) => sum + (w.status === 'Hoàn thành' ? w.calories : 0),
		0,
	);

	const sortedWorkouts = [...workouts].sort((a, b) => dayjs(b.date).unix() - dayjs(a.date).unix());

	let streak = 0;
	let checkDate = now;
	for (let i = 0; i < 365; i++) {
		const hasWorkout = sortedWorkouts.some(
			(w) => dayjs(w.date).format('YYYY-MM-DD') === checkDate.format('YYYY-MM-DD') && w.status === 'Hoàn thành',
		);
		if (hasWorkout) {
			streak++;
			checkDate = checkDate.subtract(1, 'day');
		} else if (i === 0) {
			checkDate = checkDate.subtract(1, 'day');
		} else {
			break;
		}
	}

	const activeGoals = goals.filter((g) => g.status === 'Đang thực hiện');
	const goalCompletion =
		activeGoals.length > 0
			? Math.round(
					activeGoals.reduce(
						(sum: number, g: IGoal) => sum + Math.min(100, (g.currentValue / g.targetValue) * 100),
						0,
					) / activeGoals.length,
			  )
			: 0;

	const weeksInMonth: string[] = [];
	const workoutCountsByWeek: number[] = [];
	for (let i = 0; i < 5; i++) {
		const weekStart = startOfWeek.add(i, 'week');
		if (weekStart.isAfter(now)) break;
		const weekEnd = weekStart.add(6, 'day');
		weeksInMonth.push(`Tuần ${i + 1}`);
		const count = workouts.filter((w) => {
			const date = dayjs(w.date);
			return date.isAfter(weekStart.subtract(1, 'day')) && date.isBefore(weekEnd.add(1, 'day'));
		}).length;
		workoutCountsByWeek.push(count);
	}

	const sortedMetrics = [...healthMetrics].sort((a, b) => dayjs(a.date).unix() - dayjs(b.date).unix());
	const weightData = sortedMetrics.map((m) => m.weight);
	const weightDates = sortedMetrics.map((m) => dayjs(m.date).format('DD/MM'));

	const recentWorkouts = sortedWorkouts.slice(0, 5);

	return (
		<div className='dashboard-container'>
			<Title level={2} style={{ marginBottom: 24 }}>
				Tổng quan
			</Title>

			<Row gutter={[16, 16]} className='stat-cards'>
				<Col xs={24} sm={12} lg={6}>
					<StatCard
						title='Buổi tập tháng này'
						value={thisMonthWorkouts.length}
						icon={<ThunderboltOutlined />}
						color='#1890ff'
					/>
				</Col>
				<Col xs={24} sm={12} lg={6}>
					<StatCard
						title='Calo đốt tháng này'
						value={totalCaloriesBurned}
						suffix=' kcal'
						icon={<FireOutlined />}
						color='#f5222d'
					/>
				</Col>
				<Col xs={24} sm={12} lg={6}>
					<StatCard title='Ngày tập liên tiếp' value={streak} suffix=' ngày' icon={<AimOutlined />} color='#52c41a' />
				</Col>
				<Col xs={24} sm={12} lg={6}>
					<StatCard
						title='Mục tiêu hoàn thành'
						value={goalCompletion}
						suffix='%'
						icon={<TrophyOutlined />}
						color='#faad14'
					/>
				</Col>
			</Row>

			<Row gutter={[16, 16]} className='charts-section'>
				<Col xs={24} lg={12}>
					<Card title='Số buổi tập theo tuần'>
						<ColumnChart
							xAxis={weeksInMonth}
							yAxis={[workoutCountsByWeek]}
							yLabel={['Số buổi tập']}
							height={300}
							colors={['#1890ff']}
						/>
					</Card>
				</Col>
				<Col xs={24} lg={12}>
					<Card title='Cân nặng theo thời gian'>
						{weightData.length > 0 ? (
							<LineChart
								xAxis={weightDates}
								yAxis={[weightData]}
								yLabel={['Cân nặng (kg)']}
								height={300}
								colors={['#52c41a']}
							/>
						) : (
							<div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
								<Text type='secondary'>Chưa có dữ liệu cân nặng</Text>
							</div>
						)}
					</Card>
				</Col>
			</Row>

			<Card title='5 buổi tập gần nhất' className='timeline-card'>
				{recentWorkouts.length > 0 ? (
					<Timeline>
						{recentWorkouts.map((w) => (
							<Timeline.Item key={w.id} color={w.status === 'Hoàn thành' ? 'green' : 'gray'}>
								<div className='timeline-item'>
									<div className='timeline-date'>{dayjs(w.date).format('DD/MM/YYYY')}</div>
									<div className='timeline-type'>{w.exerciseType}</div>
									<div className='timeline-details'>
										{w.duration} phút - {w.calories} calo
									</div>
								</div>
							</Timeline.Item>
						))}
					</Timeline>
				) : (
					<Text type='secondary'>Chưa có buổi tập nào</Text>
				)}
			</Card>
		</div>
	);
};

export default TrangChu;
