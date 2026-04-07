import { BarChartOutlined, CalendarOutlined, DollarOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { Card, Col, Row, Statistic, Table, Typography } from 'antd';
import React from 'react';
import Chart from 'react-apexcharts';

import { useTH06 } from '../index';

const { Title } = Typography;

const BaoCaoThongKe: React.FC = () => {
  const { destinations, travelPlans } = useTH06();
  // Mock monthly data
  const monthlyData = {
    months: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'],
    counts: [5, 12, 18, 25, 40, 55, 70, 65, 45, 30, 15, 10]
  };

  const popularLocations = destinations
    .map(d => ({
      name: d.name,
      count: Math.floor(Math.random() * 50) + 10 // Mock popularity
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const monthlyChartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: 'area',
      zoom: { enabled: false }
    },
    colors: ['#1890ff'],
    xaxis: { categories: monthlyData.months },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.9, stops: [0, 90, 100] } },
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth' }
  };

  const popularChartOptions: ApexCharts.ApexOptions = {
    chart: { type: 'bar' },
    plotOptions: { bar: { borderRadius: 4, horizontal: true } },
    xaxis: { categories: popularLocations.map(l => l.name) },
    colors: ['#52c41a'],
  };

  const revenueByCategory = [
    { category: 'Ăn uống', amount: 154000000 },
    { category: 'Lưu trú', amount: 320000000 },
    { category: 'Di chuyển', amount: 98000000 },
    { category: 'Khác', amount: 45000000 }
  ];

  const pieChartOptions: ApexCharts.ApexOptions = {
    labels: revenueByCategory.map(r => r.category),
    colors: ['#faad14', '#52c41a', '#1890ff', '#722ed1'],
    legend: { position: 'bottom' }
  };

  return (
    <div style={{ padding: '24px', maxWidth: 1200, margin: '0 auto' }}>
      <Title level={2}>Thống Kê Tổng Quan</Title>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ borderRadius: 8 }}>
            <Statistic title="Tổng lịch trình" value={travelPlans.length + 245} prefix={<CalendarOutlined />} valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ borderRadius: 8 }}>
            <Statistic title="Điểm đến" value={destinations.length} prefix={<EnvironmentOutlined />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ borderRadius: 8 }}>
            <Statistic title="Doanh thu dự kiến" value={617.5} suffix="tr" prefix={<DollarOutlined />} valueStyle={{ color: '#cf1322' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ borderRadius: 8 }}>
            <Statistic title="Đánh giá trung bình" value={4.7} suffix="/ 5" prefix={<BarChartOutlined />} valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card title="Số lượt lịch trình theo tháng" style={{ borderRadius: 12 }}>
            <Chart options={monthlyChartOptions} series={[{ name: 'Lịch trình', data: monthlyData.counts }]} type="area" height={350} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Địa điểm phổ biến nhất" style={{ borderRadius: 12 }}>
            <Chart options={popularChartOptions} series={[{ name: 'Số lượt', data: popularLocations.map(l => l.count) }]} type="bar" height={350} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={10}>
          <Card title="Tỷ lệ doanh thu theo hạng mục" style={{ borderRadius: 12 }}>
            <Chart options={pieChartOptions} series={revenueByCategory.map(r => r.amount)} type="pie" height={350} />
          </Card>
        </Col>
        <Col xs={24} lg={14}>
          <Card title="Chi tiết doanh thu chi tiêu" style={{ borderRadius: 12 }}>
            <Table
              pagination={false}
              dataSource={revenueByCategory}
              columns={[
                { title: 'Hạng mục', dataIndex: 'category', key: 'category' },
                { title: 'Tổng cộng (VNĐ)', dataIndex: 'amount', key: 'amount', render: (val) => val.toLocaleString() },
                {
                  title: 'Tỷ lệ', key: 'percent', render: (_, record) =>
                    `${((record.amount / revenueByCategory.reduce((a, b) => a + b.amount, 0)) * 100).toFixed(1)}%`
                }
              ]}
              rowKey="category"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default BaoCaoThongKe;
