import { EnvironmentOutlined, FilterOutlined, SortAscendingOutlined } from '@ant-design/icons';
import { Card, Col, Divider, Empty, Input, Rate, Row, Select, Space, Tag, Typography } from 'antd';
import React, { useMemo, useState } from 'react';
import { DestinationType } from '../../types';

import { useTH06 } from '../../index';

const { Title, Text } = Typography;
const { Option } = Select;

const TrangChu: React.FC = () => {
  const { destinations } = useTH06();
  const [filterType, setFilterType] = useState<DestinationType | 'All'>('All');
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'name'>('rating');
  const [searchText, setSearchText] = useState('');

  const filteredDestinations = useMemo(() => {
    let result = [...destinations];

    if (filterType !== 'All') {
      result = result.filter(d => d.type === filterType);
    }

    if (searchText) {
      result = result.filter(d =>
        d.name.toLowerCase().includes(searchText.toLowerCase()) ||
        d.location.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    result.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price') return a.priceLevel - b.priceLevel;
      return a.name.localeCompare(b.name);
    });

    return result;
  }, [filterType, sortBy, searchText]);

  const getTypeColor = (type: DestinationType) => {
    switch (type) {
      case 'Beach': return 'blue';
      case 'Mountain': return 'green';
      case 'City': return 'orange';
      case 'Island': return 'cyan';
      default: return 'geekblue';
    }
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: 32, textAlign: 'center' }}>
        <Title level={2}>Khám phá điểm đến nổi bật</Title>
        <Text type="secondary">Tìm kiếm và lên kế hoạch cho chuyến đi tuyệt vời của bạn</Text>
      </div>

      <Card style={{ marginBottom: 24, borderRadius: 8 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={8}>
            <Input
              placeholder="Tìm kiếm địa điểm..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} md={6}>
            <Space>
              <FilterOutlined />
              <Select
                style={{ width: 140 }}
                value={filterType}
                onChange={setFilterType}
              >
                <Option value="All">Tất cả loại hình</Option>
                <Option value="Beach">Biển</Option>
                <Option value="Mountain">Núi</Option>
                <Option value="City">Thành phố</Option>
              </Select>
            </Space>
          </Col>
          <Col xs={12} md={6}>
            <Space>
              <SortAscendingOutlined />
              <Select
                style={{ width: 140 }}
                value={sortBy}
                onChange={setSortBy}
              >
                <Option value="rating">Đánh giá cao nhất</Option>
                <Option value="price">Giá thấp nhất</Option>
                <Option value="name">Tên A-Z</Option>
              </Select>
            </Space>
          </Col>
        </Row>
      </Card>

      {filteredDestinations.length > 0 ? (
        <Row gutter={[24, 24]}>
          {filteredDestinations.map(destination => (
            <Col xs={24} sm={12} md={8} key={destination.id}>
              <Card
                hoverable
                cover={
                  <div style={{ height: 200, overflow: 'hidden' }}>
                    <img
                      alt={destination.name}
                      src={destination.image}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                }
                style={{ borderRadius: 12, overflow: 'hidden' }}
                bodyStyle={{ padding: 16 }}
              >
                <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Title level={4} style={{ margin: 0 }}>{destination.name}</Title>
                  <Tag color={getTypeColor(destination.type)}>{destination.type}</Tag>
                </div>
                <Space style={{ marginBottom: 8 }}>
                  <EnvironmentOutlined style={{ color: '#1890ff' }} />
                  <Text type="secondary">{destination.location}</Text>
                </Space>
                <div style={{ marginBottom: 12 }}>
                  <Rate disabled defaultValue={destination.rating} allowHalf style={{ fontSize: 14 }} />
                  <span style={{ marginLeft: 8, color: '#faad14', fontWeight: 'bold' }}>{destination.rating}</span>
                </div>
                <Divider style={{ margin: '12px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text type="secondary">Giá từ:</Text>
                  <Text strong style={{ color: '#f5222d', fontSize: 16 }}>
                    {((destination.costs.dining + destination.costs.accommodation) / 1000000).toFixed(1)}tr VNĐ
                  </Text>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Empty description="Không tìm thấy điểm đến nào phù hợp" />
      )}
    </div>
  );
};

export default TrangChu;
