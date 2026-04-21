import { CalendarOutlined, EyeOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons';
import { Card, Col, Empty, Input, Pagination, Row, Tag, Typography } from 'antd';
import debounce from 'lodash/debounce';
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'umi';
import { IPost, ITag } from '../../types/type';
import { getPosts, getTags } from '../../utils/storage';
import './style/index.less';

const { Title, Paragraph, Text } = Typography;

const TrangChu: React.FC<any> = (props) => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<IPost[]>([]);
  const [tags, setTags] = useState<ITag[]>([]);
  const [searchText, setSearchText] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 9;

  const loadData = () => {
    const rawPosts = getPosts().filter(p => p.status === 'Đã đăng');
    const rawTags = getTags();
    setPosts(rawPosts);
    setTags(rawTags);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleFilter = useCallback(
    debounce((text: string, tag: string | null) => {
      let result = [...posts];
      if (text) {
        result = result.filter(p =>
          p.title.toLowerCase().includes(text.toLowerCase()) ||
          p.summary.toLowerCase().includes(text.toLowerCase())
        );
      }
      if (tag) {
        result = result.filter(p => p.tags.includes(tag));
      }
      setFilteredPosts(result);
      setCurrentPage(1);
    }, 300),
    [posts]
  );

  useEffect(() => {
    handleFilter(searchText, selectedTag);
  }, [posts, searchText, selectedTag, handleFilter]);

  const pagedPosts = filteredPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="home-container">
      <div className="search-filter-section">
        <div className="filter-row">
          <Input
            placeholder="Tìm kiếm bài viết..."
            prefix={<SearchOutlined />}
            style={{ width: '100%', maxWidth: 400 }}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
          />
        </div>
        <div className="tags-filter">
          <span className="filter-label">Chủ đề:</span>
          <Tag.CheckableTag
            checked={!selectedTag}
            onChange={() => setSelectedTag(null)}
          >
            Tất cả
          </Tag.CheckableTag>
          {tags.map(tag => (
            <Tag.CheckableTag
              key={tag.slug}
              checked={selectedTag === tag.slug}
              onChange={(checked) => setSelectedTag(checked ? tag.slug : null)}
            >
              {tag.name}
            </Tag.CheckableTag>
          ))}
        </div>
      </div>

      <div className="posts-grid">
        {pagedPosts.length > 0 ? (
          <Row gutter={[24, 24]}>
            {pagedPosts.map(post => (
              <Col xs={24} sm={12} lg={8} key={post.id}>
                <Link to={`/th07/bai-viet/${post.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                  <Card
                    className="post-card"
                    cover={<img alt={post.title} src={post.thumbnail} />}
                  >
                    <div className="post-meta">
                      <span><CalendarOutlined /> {post.createdAt.split(' ')[0]}</span>
                      <span><EyeOutlined /> {post.viewCount}</span>
                    </div>
                    <Title level={4} style={{ marginBottom: 8 }}>{post.title}</Title>
                    <div style={{ marginBottom: 8 }}>
                      <Text type="secondary"><UserOutlined /> {post.author}</Text>
                    </div>
                    <Paragraph className="post-summary">{post.summary}</Paragraph>
                    <div>
                      {post.tags.map(tagSlug => {
                        const tag = tags.find(t => t.slug === tagSlug);
                        return tag ? <Tag color="blue" key={tagSlug} onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTag(tagSlug);
                        }}>{tag.name}</Tag> : null;
                      })}
                    </div>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        ) : (
          <Empty description="Không tìm thấy bài viết nào" />
        )}
      </div>

      {filteredPosts.length > pageSize && (
        <div className="pagination-container">
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={filteredPosts.length}
            onChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>
      )}
    </div>
  );
};

export default TrangChu;
