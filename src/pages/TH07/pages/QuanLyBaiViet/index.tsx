import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Badge, Button, Form, Input, message, Modal, Popconfirm, Select, Space, Table, Tabs, Tag } from 'antd';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { IPost, PostStatus } from '../../types/type';
import { generateSlug, getPosts, getTags, savePosts } from '../../utils/storage';
import './style/index.less';

const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

const QuanLyBaiViet: React.FC = () => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<IPost[]>([]);
  const [tags, setTags] = useState<{ label: string; value: string }[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<IPost | null>(null);
  const [form] = Form.useForm();

  // Filters
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<PostStatus | 'All'>('All');

  const loadData = () => {
    const rawPosts = getPosts();
    const rawTags = getTags();
    setPosts(rawPosts);
    setTags(rawTags.map(t => ({ label: t.name, value: t.slug })));
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    let result = [...posts];
    if (searchText) {
      result = result.filter(p => p.title.toLowerCase().includes(searchText.toLowerCase()));
    }
    if (statusFilter !== 'All') {
      result = result.filter(p => p.status === statusFilter);
    }
    setFilteredPosts(result);
  }, [posts, searchText, statusFilter]);

  const showModal = (post?: IPost) => {
    if (post) {
      setEditingPost(post);
      form.setFieldsValue(post);
    } else {
      setEditingPost(null);
      form.resetFields();
      form.setFieldsValue({ status: 'Nháp' });
    }
    setIsModalVisible(true);
  };

  const onFinish = (values: any) => {
    const rawPosts = getPosts();
    const slug = values.slug || generateSlug(values.title);

    const newPost: IPost = {
      ...values,
      slug,
      id: editingPost ? editingPost.id : Date.now().toString(),
      viewCount: editingPost ? editingPost.viewCount : 0,
      createdAt: editingPost ? editingPost.createdAt : moment().format('YYYY-MM-DD HH:mm:ss'),
    };

    if (editingPost) {
      const updatedPosts = rawPosts.map(p => p.id === editingPost.id ? newPost : p);
      savePosts(updatedPosts);
      message.success('Cập nhật bài viết thành công');
    } else {
      savePosts([...rawPosts, newPost]);
      message.success('Thêm bài viết mới thành công');
    }
    setIsModalVisible(false);
    loadData();
  };

  const handleDelete = (id: string) => {
    const rawPosts = getPosts();
    savePosts(rawPosts.filter(p => p.id !== id));
    message.success('Xóa bài viết thành công');
    loadData();
  };

  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      width: '30%',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: PostStatus) => (
        <Tag color={status === 'Đã đăng' ? 'green' : 'orange'}>{status}</Tag>
      ),
    },
    {
      title: 'Thẻ',
      dataIndex: 'tags',
      key: 'tags',
      render: (postTags: string[]) => (
        <>
          {postTags.map(t => {
            const tagName = tags.find(tag => tag.value === t)?.label || t;
            return <Tag key={t}>{tagName}</Tag>;
          })}
        </>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'viewCount',
      key: 'viewCount',
      sorter: (a: IPost, b: IPost) => a.viewCount - b.viewCount,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: IPost) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} onClick={() => showModal(record)}>Sửa</Button>
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa bài viết này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button icon={<DeleteOutlined />} danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="post-management-container">
      <div className="header-actions">
        <h2>Quản lý bài viết</h2>
        <div className="filter-actions">
          <Input
            placeholder="Tìm kiếm tiêu đề..."
            prefix={<SearchOutlined />}
            style={{ width: 250 }}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
            Viết bài mới
          </Button>
        </div>
      </div>

      <div className="status-tabs-container" style={{ marginBottom: 16 }}>
        <Tabs
          activeKey={statusFilter}
          onChange={(key) => setStatusFilter(key as any)}
        >
          <TabPane
            tab={
              <span>
                Tất cả <Badge count={posts.length} offset={[10, -5]} size="small" />
              </span>
            }
            key="All"
          />
          <TabPane
            tab={
              <span>
                Đã đăng <Badge count={posts.filter(p => p.status === 'Đã đăng').length} offset={[10, -5]} size="small" style={{ backgroundColor: '#52c41a' }} />
              </span>
            }
            key="Đã đăng"
          />
          <TabPane
            tab={
              <span>
                Nháp <Badge count={posts.filter(p => p.status === 'Nháp').length} offset={[10, -5]} size="small" style={{ backgroundColor: '#faad14' }} />
              </span>
            }
            key="Nháp"
          />
        </Tabs>
      </div>

      <Table columns={columns} dataSource={filteredPosts} rowKey="id" />

      <Modal
        title={editingPost ? 'Sửa bài viết' : 'Viết bài mới'}
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        width={800}
      >
        <Form form={form} onFinish={onFinish} layout="vertical">
          <Form.Item
            name="title"
            label="Tiêu đề"
            rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
          >
            <Input onChange={(e) => {
              if (!editingPost) form.setFieldsValue({ slug: generateSlug(e.target.value) });
            }} />
          </Form.Item>
          <Form.Item
            name="slug"
            label="Slug (Tự động tạo)"
            rules={[{ required: true, message: 'Vui lòng nhập slug' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="summary"
            label="Tóm tắt"
            rules={[{ required: true, message: 'Vui lòng nhập tóm tắt' }]}
          >
            <TextArea rows={2} />
          </Form.Item>
          <Form.Item
            name="content"
            label="Nội dung (Markdown)"
            rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
          >
            <TextArea rows={6} />
          </Form.Item>
          <Form.Item
            name="thumbnail"
            label="Ảnh đại diện (URL)"
            rules={[{ required: true, message: 'Vui lòng nhập URL ảnh' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="tags"
            label="Thẻ"
            rules={[{ required: true, message: 'Chọn ít nhất một thẻ' }]}
          >
            <Select mode="multiple" placeholder="Chọn thẻ...">
              {tags.map(t => <Option key={t.value} value={t.value}>{t.label}</Option>)}
            </Select>
          </Form.Item>
          <Form.Item
            name="author"
            label="Tác giả"
            rules={[{ required: true, message: 'Vui lòng nhập tên tác giả' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true }]}
          >
            <Select>
              <Option value="Nháp">Nháp</Option>
              <Option value="Đã đăng">Đã đăng</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default QuanLyBaiViet;
