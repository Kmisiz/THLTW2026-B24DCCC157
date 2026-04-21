import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Form, Input, message, Modal, Popconfirm, Space, Table } from 'antd';
import React, { useEffect, useState } from 'react';
import { ITag } from '../../types/type';
import { generateSlug, getPosts, getTags, saveTags } from '../../utils/storage';
import './style/index.less';
import { ITagWithCount } from './types/type';

const QuanLyThe: React.FC = () => {
  const [tags, setTags] = useState<ITagWithCount[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTag, setEditingTag] = useState<ITag | null>(null);
  const [form] = Form.useForm();

  const loadTags = () => {
    const rawTags = getTags();
    const posts = getPosts();
    const tagsWithCount = rawTags.map(tag => ({
      ...tag,
      postCount: posts.filter(post => post.tags.includes(tag.slug)).length,
    }));
    setTags(tagsWithCount);
  };

  useEffect(() => {
    loadTags();
  }, []);

  const showModal = (tag?: ITag) => {
    if (tag) {
      setEditingTag(tag);
      form.setFieldsValue(tag);
    } else {
      setEditingTag(null);
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const onFinish = (values: { name: string }) => {
    const rawTags = getTags();
    const slug = generateSlug(values.name);

    if (editingTag) {
      // Check if new name exists (other than current)
      if (rawTags.some(t => t.slug === slug && t.slug !== editingTag.slug)) {
        message.error('Tên thẻ đã tồn tại');
        return;
      }
      const updatedTags = rawTags.map(t =>
        t.slug === editingTag.slug ? { name: values.name, slug } : t
      );
      saveTags(updatedTags);
      message.success('Cập nhật thẻ thành công');
    } else {
      if (rawTags.some(t => t.slug === slug)) {
        message.error('Tên thẻ đã tồn tại');
        return;
      }
      saveTags([...rawTags, { name: values.name, slug }]);
      message.success('Thêm thẻ mới thành công');
    }
    setIsModalVisible(false);
    loadTags();
  };

  const handleDelete = (slug: string) => {
    const rawTags = getTags();
    const posts = getPosts();
    const isUsed = posts.some(p => p.tags.includes(slug));

    if (isUsed) {
      message.warning('Không thể xóa thẻ đang được sử dụng trong bài viết');
      return;
    }

    const filteredTags = rawTags.filter(t => t.slug !== slug);
    saveTags(filteredTags);
    message.success('Xóa thẻ thành công');
    loadTags();
  };

  const columns = [
    {
      title: 'Tên thẻ',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Slug',
      dataIndex: 'slug',
      key: 'slug',
    },
    {
      title: 'Số bài viết',
      dataIndex: 'postCount',
      key: 'postCount',
      sorter: (a: ITagWithCount, b: ITagWithCount) => a.postCount - b.postCount,
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: ITagWithCount) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} onClick={() => showModal(record)}>Sửa</Button>
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa thẻ này?"
            onConfirm={() => handleDelete(record.slug)}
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
    <div className="tag-management-container">
      <div className="header-actions">
        <h2>Quản lý thẻ</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
          Thêm thẻ mới
        </Button>
      </div>

      <Table columns={columns} dataSource={tags} rowKey="slug" />

      <Modal
        title={editingTag ? 'Sửa thẻ' : 'Thêm thẻ mới'}
        visible={isModalVisible}
        onCancel={handleCancel}
        onOk={() => form.submit()}
      >
        <Form form={form} onFinish={onFinish} layout="vertical">
          <Form.Item
            name="name"
            label="Tên thẻ"
            rules={[{ required: true, message: 'Vui lòng nhập tên thẻ' }]}
          >
            <Input placeholder="Nhập tên thẻ..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default QuanLyThe;
