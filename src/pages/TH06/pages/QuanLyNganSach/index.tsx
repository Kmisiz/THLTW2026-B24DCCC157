import { CarOutlined, CoffeeOutlined, HomeOutlined, ThunderboltOutlined, WarningOutlined } from '@ant-design/icons';
import { Alert, Card, Col, Progress, Row, Statistic, Table, Tag, Typography } from 'antd';
import React, { useMemo } from 'react';
import Chart from 'react-apexcharts';

import { useTH06 } from '../../index';

const { Title, Text } = Typography;

const QuanLyNganSach: React.FC = () => {
  const { destinations, travelPlans } = useTH06();
  const currentPlan = travelPlans[0];

  const budgetStats = useMemo(() => {
    let dining = 0, accommodation = 0, transport = 0, other = 0;

    currentPlan.items.forEach(item => {
      const dest = destinations.find(d => d.id === item.destinationId);
      if (dest) {
        dining += dest.costs.dining || 0;
        accommodation += dest.costs.accommodation || 0;
        transport += dest.costs.transport || 0;
        other += dest.costs.other || 0;
      }
    });

    const total = dining + accommodation + transport + other;
    return { dining, accommodation, transport, other, total };
  }, [currentPlan, destinations]);

  const chartOptions: ApexCharts.ApexOptions = {
    labels: ['Ăn uống', 'Lưu trú', 'Di chuyển', 'Khác'],
    colors: ['#ffc107', '#4caf50', '#2196f3', '#9c27b0'],
    legend: {
      position: 'bottom'
    },
    responsive: [{
      breakpoint: 480,
      options: {
        chart: {
          width: 300
        },
        legend: {
          position: 'bottom'
        }
      }
    }]
  };

  const chartSeries = [
    budgetStats.dining,
    budgetStats.accommodation,
    budgetStats.transport,
    budgetStats.other
  ];

  const budgetUsagePercent = Math.min(100, (budgetStats.total / currentPlan.budgetLimit) * 100);
  const isOverBudget = budgetStats.total > currentPlan.budgetLimit;

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '20px' }}>
      <Title level={2}>Quản Lý Ngân Sách</Title>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card bodyStyle={{ padding: 24 }} style={{ borderRadius: 12 }}>
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <Text strong style={{ fontSize: 16 }}>Tổng quan ngân sách ({((budgetStats.total / 1000000).toFixed(2))} tr / {(currentPlan.budgetLimit / 1000000).toFixed(1)} tr VNĐ)</Text>
                <Tag color={isOverBudget ? 'red' : 'green'}>
                  {isOverBudget ? 'Vượt ngân sách' : 'Trong tầm kiểm soát'}
                </Tag>
              </div>
              <Progress
                percent={parseFloat(budgetUsagePercent.toFixed(1))}
                status={isOverBudget ? 'exception' : 'active'}
                strokeWidth={12}
                strokeColor={isOverBudget ? '#ff4d4f' : '#52c41a'}
              />
            </div>

            {isOverBudget && (
              <Alert
                message="Cảnh báo chi phí"
                description={`Bạn đã vượt quá ngân sách dự kiến ${((budgetStats.total - currentPlan.budgetLimit) / 1000000).toFixed(2)} tr VNĐ. Vui lòng điều chỉnh lại lịch trình hoặc tăng hạn mức.`}
                type="error"
                showIcon
                icon={<WarningOutlined />}
                style={{ marginBottom: 24, borderRadius: 8 }}
              />
            )}

            <Row gutter={16}>
              <Col span={6}>
                <Card size="small" style={{ background: '#fff9f0', border: 'none' }}>
                  <Statistic
                    title="Ăn uống"
                    value={budgetStats.dining / 1000}
                    suffix="k"
                    prefix={<CoffeeOutlined style={{ color: '#ff9800' }} />}
                  />
                </Card>
              </Col>
              <Col span={12} offset={6}>
                {/* Just space filler or more stats */}
              </Col>
              <Col span={6}>
                <Card size="small" style={{ background: '#f6ffed', border: 'none' }}>
                  <Statistic
                    title="Lưu trú"
                    value={budgetStats.accommodation / 1000}
                    suffix="k"
                    prefix={<HomeOutlined style={{ color: '#52c41a' }} />}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card size="small" style={{ background: '#e6f7ff', border: 'none' }}>
                  <Statistic
                    title="Di chuyển"
                    value={budgetStats.transport / 1000}
                    suffix="k"
                    prefix={<CarOutlined style={{ color: '#1890ff' }} />}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card size="small" style={{ background: '#f9f0ff', border: 'none' }}>
                  <Statistic
                    title="Khác"
                    value={budgetStats.other / 1000}
                    suffix="k"
                    prefix={<ThunderboltOutlined style={{ color: '#722ed1' }} />}
                  />
                </Card>
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Phân bổ chi tiêu" style={{ height: '100%', borderRadius: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <Chart
                options={chartOptions}
                series={chartSeries}
                type="donut"
                width="100%"
              />
            </div>
          </Card>
        </Col>
      </Row>

      <Card title="Chi tiết chi phí theo điểm đến" style={{ marginTop: 24, borderRadius: 12 }}>
        <Table
          pagination={false}
          dataSource={currentPlan.items.map(item => {
            const dest = destinations.find(d => d.id === item.destinationId);
            return {
              key: item.id,
              name: dest?.name || 'Không xác định',
              day: item.day,
              dining: dest?.costs.dining || 0,
              accommodation: dest?.costs.accommodation || 0,
              transport: dest?.costs.transport || 0,
              other: dest?.costs.other || 0,
              total: (dest?.costs.dining || 0) + (dest?.costs.accommodation || 0) + (dest?.costs.transport || 0) + (dest?.costs.other || 0)
            };
          })}
          columns={[
            { title: 'Điểm đến', dataIndex: 'name', key: 'name' },
            { title: 'Ngày', dataIndex: 'day', key: 'day', render: (day) => `Ngày ${day}` },
            { title: 'Ăn uống', dataIndex: 'dining', key: 'dining', render: (val) => `${(val / 1000).toFixed(0)}k` },
            { title: 'Lưu trú', dataIndex: 'accommodation', key: 'accommodation', render: (val) => `${(val / 1000).toFixed(0)}k` },
            { title: 'Di chuyển', dataIndex: 'transport', key: 'transport', render: (val) => `${(val / 1000).toFixed(0)}k` },
            { title: 'Tổng cộng', dataIndex: 'total', key: 'total', render: (val) => <Text strong style={{ color: '#f5222d' }}>${(val / 1000).toFixed(0)}k</Text> },
          ]}
        />
      </Card>
    </div>
  );
};

export default QuanLyNganSach;
