import { Button, Card, Col, DatePicker, Rate, Row, Table, Tabs, Tag } from 'antd';
import type { RangeValue } from 'rc-picker/lib/interface';
import moment, { Moment } from 'moment';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import DonutChart from '../../../components/Chart/DonutChart';
import LineChart from '../../../components/Chart/LineChart';

import { Appointment, Rating, getAppointmentsFromStorage, getRatingsFromStorage } from '../QuanLyLichHen/types';

const { TabPane } = Tabs;
const { RangePicker } = DatePicker;

const ThongKeBaoCao: React.FC = () => {
	const [appointments, setAppointments] = useState<Appointment[]>([]);
	const [ratings, setRatings] = useState<Rating[]>([]);
	const [filteredAppts, setFilteredAppts] = useState<Appointment[]>([]);
	const [viewType, setViewType] = useState<'day' | 'month'>('day');

	const loadData = useCallback(() => {
		const apptData = getAppointmentsFromStorage().filter((a) => a.status === 'completed');
		setAppointments(apptData);
		setFilteredAppts(apptData);
		setRatings(getRatingsFromStorage());
	}, []);

	useEffect(() => {
		loadData();
	}, [loadData]);

	const handleDateChange = useCallback(
		(dates: RangeValue<Moment>) => {
			if (dates && dates[0] && dates[1]) {
				const filtered = appointments.filter((a) => {
					const apptDate = moment(a.date, 'YYYY-MM-DD');
					return apptDate.isBetween(dates[0]!, dates[1]!, null, '[]');
				});
				setFilteredAppts(filtered);
			} else {
				setFilteredAppts(appointments);
			}
		},
		[appointments],
	);

	const handleViewTypeChange = useCallback((type: 'day' | 'month') => {
		setViewType(type);
	}, []);

	const appointmentStats = useMemo(() => {
		const stats: Record<string, number> = {};
		filteredAppts.forEach((a) => {
			const key = viewType === 'day' ? a.date : moment(a.date, 'YYYY-MM-DD').format('YYYY-MM');
			stats[key] = (stats[key] || 0) + 1;
		});
		return Object.entries(stats).map(([date, count]) => ({ date, count }));
	}, [filteredAppts, viewType]);

	const serviceRevenue = useMemo(() => {
		const stats: Record<string, number> = {};
		filteredAppts.forEach((a) => {
			stats[a.serviceName] = (stats[a.serviceName] || 0) + a.servicePrice;
		});
		return Object.entries(stats);
	}, [filteredAppts]);

	const employeeRevenue = useMemo(() => {
		const stats: Record<string, number> = {};
		filteredAppts.forEach((a) => {
			stats[a.employeeName] = (stats[a.employeeName] || 0) + a.servicePrice;
		});
		return Object.entries(stats);
	}, [filteredAppts]);

	const totalRevenue = useMemo(() => {
		return filteredAppts.reduce((sum, a) => sum + a.servicePrice, 0);
	}, [filteredAppts]);

	const totalAppointments = filteredAppts.length;

	const ratingStats = useMemo(() => {
		const avgRating =
			ratings.length > 0 ? parseFloat((ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)) : 0;

		const ratingDistribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
		ratings.forEach((r) => {
			ratingDistribution[r.rating] = (ratingDistribution[r.rating] || 0) + 1;
		});

		const ratingByEmployee: Record<string, { total: number; count: number; avg: number }> = {};
		ratings.forEach((r) => {
			const appt = appointments.find((a) => a.id === r.appointmentId);
			const employeeName = appt?.employeeName || 'Unknown';
			if (!ratingByEmployee[employeeName]) {
				ratingByEmployee[employeeName] = { total: 0, count: 0, avg: 0 };
			}
			ratingByEmployee[employeeName].total += r.rating;
			ratingByEmployee[employeeName].count += 1;
		});
		Object.keys(ratingByEmployee).forEach((name) => {
			ratingByEmployee[name].avg = parseFloat((ratingByEmployee[name].total / ratingByEmployee[name].count).toFixed(1));
		});

		return {
			totalRatings: ratings.length,
			avgRating,
			ratingDistribution,
			ratingByEmployee,
		};
	}, [ratings, appointments]);

	const statsColumns = useMemo(
		() => [
			{ title: 'Ngày/Tháng', dataIndex: 'date', key: 'date' },
			{ title: 'Số lịch hẹn', dataIndex: 'count', key: 'count' },
		],
		[],
	);

	const serviceColumns = useMemo(
		() => [
			{ title: 'Dịch vụ', dataIndex: 'service', key: 'service' },
			{
				title: 'Doanh thu',
				dataIndex: 'revenue',
				key: 'revenue',
				render: (v: number) => `${v.toLocaleString()} VNĐ`,
			},
		],
		[],
	);

	const employeeColumns = useMemo(
		() => [
			{ title: 'Nhân viên', dataIndex: 'employee', key: 'employee' },
			{
				title: 'Doanh thu',
				dataIndex: 'revenue',
				key: 'revenue',
				render: (v: number) => `${v.toLocaleString()} VNĐ`,
			},
		],
		[],
	);

	const serviceData = useMemo(() => serviceRevenue.map(([s, r]) => ({ service: s, revenue: r })), [serviceRevenue]);

	const employeeData = useMemo(() => employeeRevenue.map(([e, r]) => ({ employee: e, revenue: r })), [employeeRevenue]);

	const lineChartProps = useMemo(
		() => ({
			xAxis: appointmentStats.map((s) => s.date),
			yAxis: [appointmentStats.map((s) => s.count)],
			yLabel: ['Số lượng'],
		}),
		[appointmentStats],
	);

	const serviceDonutProps = useMemo(
		() => ({
			xAxis: serviceData.map((s) => s.service),
			yAxis: [serviceData.map((s) => s.revenue)],
			yLabel: ['Doanh thu'],
		}),
		[serviceData],
	);

	const employeeDonutProps = useMemo(
		() => ({
			xAxis: employeeData.map((e) => e.employee),
			yAxis: [employeeData.map((e) => e.revenue)],
			yLabel: ['Doanh thu'],
		}),
		[employeeData],
	);

	return (
		<div style={{ padding: '24px' }}>
			<Card>
				<Row gutter={16} style={{ marginBottom: 16 }}>
					<Col>
						<RangePicker onChange={handleDateChange} />
					</Col>
					<Col>
						<Button
							type={viewType === 'day' ? 'primary' : 'default'}
							onClick={() => handleViewTypeChange('day')}
							style={{ marginRight: 8 }}
						>
							Theo ngày
						</Button>
						<Button type={viewType === 'month' ? 'primary' : 'default'} onClick={() => handleViewTypeChange('month')}>
							Theo tháng
						</Button>
					</Col>
				</Row>
				<Row gutter={16}>
					<Col span={8}>
						<Tag color='blue'>Tổng lịch hẹn: {totalAppointments}</Tag>
					</Col>
					<Col span={8}>
						<Tag color='green'>Doanh thu: {totalRevenue.toLocaleString()} VNĐ</Tag>
					</Col>
					<Col span={8}>
						<Tag color='purple'>
							Đánh giá TB: {ratingStats.avgRating} / 5 ({ratingStats.totalRatings} đánh giá)
						</Tag>
					</Col>
				</Row>
			</Card>

			<Tabs defaultActiveKey='lichhen'>
				<TabPane tab='Thống kê lịch hẹn' key='lichhen'>
					<Card style={{ marginTop: 16 }}>
						<LineChart {...lineChartProps} />
						<Table columns={statsColumns} dataSource={appointmentStats} rowKey='date' pagination={false} size='small' />
					</Card>
				</TabPane>
				<TabPane tab='Doanh thu theo dịch vụ' key='dichvu'>
					<Card style={{ marginTop: 16 }}>
						<DonutChart {...serviceDonutProps} />
						<Table columns={serviceColumns} dataSource={serviceData} rowKey='service' pagination={false} size='small' />
					</Card>
				</TabPane>
				<TabPane tab='Doanh thu theo nhân viên' key='nhanvien'>
					<Card style={{ marginTop: 16 }}>
						<DonutChart {...employeeDonutProps} />
						<Table
							columns={employeeColumns}
							dataSource={employeeData}
							rowKey='employee'
							pagination={false}
							size='small'
						/>
					</Card>
				</TabPane>
				<TabPane tab='Thống kê đánh giá' key='danhgia'>
					<Card style={{ marginTop: 16 }}>
						<Row gutter={16}>
							<Col span={8}>
								<div style={{ textAlign: 'center' }}>
									<div style={{ fontSize: 32, fontWeight: 'bold', color: '#faad14' }}>{ratingStats.avgRating}</div>
									<div>
										<Rate disabled value={ratingStats.avgRating} allowHalf />
									</div>
									<div>Điểm trung bình</div>
								</div>
							</Col>
							<Col span={8}>
								<div style={{ textAlign: 'center' }}>
									<div style={{ fontSize: 32, fontWeight: 'bold', color: '#1890ff' }}>{ratingStats.totalRatings}</div>
									<div>Tổng số đánh giá</div>
								</div>
							</Col>
							<Col span={8}>
								<div>
									{[5, 4, 3, 2, 1].map((star) => (
										<div key={star} style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
											<span style={{ width: 20 }}>{star}</span>
											<Rate disabled value={star} style={{ fontSize: 12 }} />
											<div
												style={{
													flex: 1,
													height: 8,
													background: '#f0f0f0',
													borderRadius: 4,
													marginLeft: 8,
													overflow: 'hidden',
												}}
											>
												<div
													style={{
														width: `${
															ratingStats.totalRatings > 0
																? (ratingStats.ratingDistribution[star] / ratingStats.totalRatings) * 100
																: 0
														}%`,
														height: '100%',
														background: '#faad14',
													}}
												/>
											</div>
											<span style={{ width: 40, textAlign: 'right' }}>{ratingStats.ratingDistribution[star]}</span>
										</div>
									))}
								</div>
							</Col>
						</Row>
						<Table
							columns={[
								{ title: 'Nhân viên', dataIndex: 'employee', key: 'employee' },
								{
									title: 'Đánh giá TB',
									dataIndex: 'avg',
									key: 'avg',
									render: (val: number) => (
										<div>
											<Rate disabled value={val} allowHalf style={{ fontSize: 14 }} />
											<span style={{ marginLeft: 8 }}>{val}</span>
										</div>
									),
								},
								{ title: 'Số đánh giá', dataIndex: 'count', key: 'count' },
							]}
							dataSource={Object.entries(ratingStats.ratingByEmployee).map(([employee, data]) => ({
								employee,
								avg: data.avg,
								count: data.count,
							}))}
							rowKey='employee'
							pagination={false}
							size='small'
							style={{ marginTop: 16 }}
						/>
					</Card>
				</TabPane>
			</Tabs>
		</div>
	);
};

export default ThongKeBaoCao;
