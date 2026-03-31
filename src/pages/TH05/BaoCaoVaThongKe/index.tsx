import { CheckCircleOutlined, CloseCircleOutlined, FileSearchOutlined, TeamOutlined } from '@ant-design/icons';
import { Card, Col, Row, Statistic, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import Chart from 'react-apexcharts';

const { Title } = Typography;

const STORAGE_KEY_REGS = 'th05_member_registrations';
const STORAGE_KEY_CLUBS = 'th05_clubs';

interface IRegistration {
  id: string;
  club: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

interface IClub {
  id: string;
  name: string;
}

const BaoCaoVaThongKe: React.FC = () => {
  const [stats, setStats] = useState({
    totalClubs: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  const [chartData, setChartData] = useState<any>({
    series: [],
    options: {
      chart: {
        type: 'bar',
        height: 350,
        stacked: false,
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '55%',
          endingShape: 'rounded'
        },
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent']
      },
      xaxis: {
        categories: [],
      },
      yaxis: {
        title: {
          text: 'Số lượng đơn'
        }
      },
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (val: number) {
            return val + " đơn"
          }
        }
      },
      colors: ['#faad14', '#52c41a', '#ff4d4f'] // Pending, Approved, Rejected colors
    }
  });

  useEffect(() => {
    const savedRegs = localStorage.getItem(STORAGE_KEY_REGS);
    const savedClubs = localStorage.getItem(STORAGE_KEY_CLUBS);

    let regs: IRegistration[] = [];
    let clubs: IClub[] = [];

    if (savedRegs) {
      try { regs = JSON.parse(savedRegs); } catch (e) { regs = []; }
    }
    if (savedClubs) {
      try { clubs = JSON.parse(savedClubs); } catch (e) { clubs = []; }
    }

    // Calculate general stats
    const pendingCount = regs.filter(r => r.status === 'Pending').length;
    const approvedCount = regs.filter(r => r.status === 'Approved').length;
    const rejectedCount = regs.filter(r => r.status === 'Rejected').length;

    setStats({
      totalClubs: clubs.length,
      pending: pendingCount,
      approved: approvedCount,
      rejected: rejectedCount,
    });

    // Calculate chart data
    const clubNames = clubs.map(c => c.name);
    const pendingSeries = clubNames.map(name => regs.filter(r => r.club === name && r.status === 'Pending').length);
    const approvedSeries = clubNames.map(name => regs.filter(r => r.club === name && r.status === 'Approved').length);
    const rejectedSeries = clubNames.map(name => regs.filter(r => r.club === name && r.status === 'Rejected').length);

    setChartData((prev: any) => ({
      ...prev,
      series: [
        { name: 'Chờ duyệt', data: pendingSeries },
        { name: 'Đã duyệt', data: approvedSeries },
        { name: 'Từ chối', data: rejectedSeries },
      ],
      options: {
        ...prev.options,
        xaxis: {
          categories: clubNames,
        }
      }
    }));
  }, []);

  return (
    <div style={{ padding: '24px' }}>
      <Title level={2} style={{ marginBottom: 24 }}>Báo cáo và Thống kê</Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <Statistic
              title="Tổng số Câu lạc bộ"
              value={stats.totalClubs}
              prefix={<TeamOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <Statistic
              title="Đơn chờ duyệt"
              value={stats.pending}
              prefix={<FileSearchOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <Statistic
              title="Đơn đã duyệt"
              value={stats.approved}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <Statistic
              title="Đơn bị từ chối"
              value={stats.rejected}
              prefix={<CloseCircleOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      <Row style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card
            title="Thống kê đơn đăng ký theo từng Câu lạc bộ"
            bordered={false}
            style={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
          >
            {chartData.series.length > 0 && (
              <Chart
                options={chartData.options}
                series={chartData.series}
                type="bar"
                height={400}
              />
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default BaoCaoVaThongKe;
