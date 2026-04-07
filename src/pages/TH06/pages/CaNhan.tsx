import { EditOutlined, HomeOutlined, MailOutlined, PhoneOutlined, ShareAltOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, Button, Card, Col, Divider, Row, Space, Tag, Typography } from 'antd';

const { Title, Text } = Typography;

const CaNhan = () => {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '24px' }}>
      <Card bordered={false} style={{ borderRadius: 16, overflow: 'hidden' }}>
        <div style={{ background: 'linear-gradient(135deg, #1890ff 0%, #722ed1 100%)', height: 120, margin: '-24px -24px 0 -24px' }} />
        <div style={{ textAlign: 'center', marginTop: '-60px' }}>
          <Avatar size={120} icon={<UserOutlined />} style={{ border: '4px solid #fff', backgroundColor: '#87d068' }} />
          <Title level={2} style={{ marginTop: 12, marginBottom: 4 }}>Nguyễn Văn A</Title>
          <Text type="secondary">Thành viên Kim Cương</Text>
        </div>

        <Divider />

        <Row gutter={[32, 32]}>
          <Col xs={24} md={12}>
            <Title level={4}>Thông tin cá nhân</Title>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <Space><MailOutlined /> <Text>nguyenvana@gmail.com</Text></Space>
              <Space><PhoneOutlined /> <Text>090 123 4567</Text></Space>
              <Space><HomeOutlined /> <Text>Quận 1, TP. Hồ Chí Minh</Text></Space>
            </Space>
          </Col>
          <Col xs={24} md={12}>
            <Title level={4}>Sở thích du lịch</Title>
            <Space wrap>
              <Tag color="blue">Khám phá</Tag>
              <Tag color="green">Thiên nhiên</Tag>
              <Tag color="orange">Ẩm thực</Tag>
              <Tag color="cyan">Nghỉ dưỡng</Tag>
              <Tag color="purple">Phượt</Tag>
            </Space>
            <Divider dashed />
            <Space>
              <Button type="primary" icon={<EditOutlined />}>Sửa thông tin</Button>
              <Button icon={<ShareAltOutlined />}>Chia sẻ</Button>
            </Space>
          </Col>
        </Row>
      </Card>

      <Card title="Các chuyến đi đã lưu" style={{ marginTop: 24, borderRadius: 16 }}>
        <Row gutter={16}>
          {[1, 2].map(i => (
            <Col span={12} key={i}>
              <Card size="small" hoverable>
                <Card.Meta title={`Chuyến đi ${i}`} description="7 ngày - 15/07/2023" />
              </Card>
            </Col>
          ))}
        </Row>
      </Card>
    </div>
  );
};

export default CaNhan;
