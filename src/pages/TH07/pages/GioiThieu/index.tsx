import { FacebookOutlined, GithubOutlined, LinkedinOutlined, SolutionOutlined } from '@ant-design/icons';
import { Tag, Typography } from 'antd';
import React from 'react';
import { AUTHOR_INFO } from '../../types/data';
import './style/index.less';

const { Title, Paragraph } = Typography;

const GioiThieu: React.FC = () => {
  const author = AUTHOR_INFO;

  const getIcon = (type: string) => {
    switch (type) {
      case 'github': return <GithubOutlined />;
      case 'linkedin': return <LinkedinOutlined />;
      case 'facebook': return <FacebookOutlined />;
      default: return <SolutionOutlined />;
    }
  };

  return (
    <div className="about-container">
      <div className="author-header">
        <img src={author.avatar} alt={author.name} className="avatar" />
        <Title level={1}>{author.name}</Title>
      </div>

      <Title level={4} className="section-title">Tiểu sử</Title>
      <Paragraph className="author-bio">
        {author.bio}
      </Paragraph>

      <Title level={4} className="section-title">Kỹ năng</Title>
      <div className="skills-list">
        {author.skills.map(skill => (
          <Tag color="blue" key={skill}>{skill}</Tag>
        ))}
      </div>

      <div className="social-links">
        {author.socials.map(social => (
          <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" title={social.label}>
            {getIcon(social.icon)}
          </a>
        ))}
      </div>
    </div>
  );
};

export default GioiThieu;
