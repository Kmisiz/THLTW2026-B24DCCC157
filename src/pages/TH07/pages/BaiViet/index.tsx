import { ArrowLeftOutlined, CalendarOutlined, EyeOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Empty, Space, Tag, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'umi';
import { IPost, ITag } from '../../types/type';
import { getPosts, getTags, incrementViewCount } from '../../utils/storage';
import './style/index.less';
const { Title } = Typography;

const BaiViet: React.FC<any> = (props) => {
  const { slug } = props.match.params || {};
  const [post, setPost] = useState<IPost | null>(null);
  const [tags, setTags] = useState<ITag[]>([]);
  useEffect(() => {
    if (slug) {
      incrementViewCount(slug);
      const allPosts = getPosts();
      const currentPost = allPosts.find((p) => p.slug === slug);

      if (currentPost) {
        setPost(currentPost);
      }
      setTags(getTags());
    }
  }, [slug]);

  if (!slug || !post) {
    return (
      <div className="post-detail-container">
        <Link to="/th07/trang-chu">
          <Button
            icon={<ArrowLeftOutlined />}
            className="back-button"
          >
            Quay lại danh sách
          </Button>
        </Link>
        <Empty description="Không tìm thấy bài viết" />
      </div>
    );
  }

  return (
    <div className="post-detail-container">
      <Link to="/th07/trang-chu">
        <Button
          icon={<ArrowLeftOutlined />}
          className="back-button"
        >
          Quay lại danh sách
        </Button>
      </Link>

      <div className="post-header">
        <Title>{post.title}</Title>
        <div className="post-meta">
          <span><UserOutlined /> {post.author}</span>
          <span><CalendarOutlined /> {post.createdAt}</span>
          <span><EyeOutlined /> {post.viewCount} lượt xem</span>
        </div>
        <Space wrap>
          {post.tags.map(tSlug => {
            const tag = tags.find(t => t.slug === tSlug);
            return <Tag color="blue" key={tSlug}>{tag?.name || tSlug}</Tag>;
          })}
        </Space>
      </div>

      <div className="thumbnail-container">
        <img src={post.thumbnail} alt={post.title} />
      </div>

      <div className="markdown-content">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
  );
};

export default BaiViet;
