import { DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Input, Popconfirm, Select, Space, Table, Tag, Tooltip } from 'antd';
import React from 'react';
import type { KhoaHoc } from '../types/types';

const { Option } = Select;

interface CourseListProps {
  courses: KhoaHoc[];
  onAdd: () => void;
  onEdit: (course: KhoaHoc) => void;
  onView: (course: KhoaHoc) => void;
  onDelete: (course: KhoaHoc) => void;
  searchText: string;
  setSearchText: (text: string) => void;
  teacherFilter: string | undefined;
  setTeacherFilter: (value: string | undefined) => void;
  statusFilter: string | undefined;
  setStatusFilter: (value: string | undefined) => void;
  teachers: { id: string; name: string }[];
}

const CourseList: React.FC<CourseListProps> = ({
  courses,
  onAdd,
  onEdit,
  onView,
  onDelete,
  searchText,
  setSearchText,
  teacherFilter,
  setTeacherFilter,
  statusFilter,
  setStatusFilter,
  teachers,
}) => {
  const filteredCourses = courses.filter((course) => {
    const matchSearch = course.courseName.toLowerCase().includes(searchText.toLowerCase());
    const matchTeacher = !teacherFilter || course.teacher === teacherFilter;
    const matchStatus = !statusFilter || course.state === statusFilter;
    return matchSearch && matchTeacher && matchStatus;
  });

  const columns = [
    {
      title: 'STT',
      key: 'stt',
      width: 60,
      align: 'center' as const,
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Tên khóa học',
      dataIndex: 'courseName',
      key: 'courseName',
      sorter: (a: KhoaHoc, b: KhoaHoc) => a.courseName.localeCompare(b.courseName),
      render: (text: string) => <span style={{ fontWeight: 600, color: '#1890ff' }}>{text}</span>,
    },
    {
      title: 'Giảng viên',
      dataIndex: 'teacher',
      key: 'teacher',
    },
    {
      title: 'Học viên',
      dataIndex: 'studentNumber',
      key: 'studentNumber',
      align: 'center' as const,
      sorter: (a: KhoaHoc, b: KhoaHoc) => a.studentNumber - b.studentNumber,
      render: (num: number) => <Tag color="blue">{num} học viên</Tag>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'state',
      key: 'state',
      render: (state: string) => {
        let color = 'green';
        if (state === 'Đã kết thúc') color = 'red';
        if (state === 'Tạm dừng') color = 'orange';
        return <Tag color={color}>{state}</Tag>;
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      align: 'center' as const,
      render: (_: any, record: KhoaHoc) => (
        <Space size="small">
          <Tooltip title="Xem chi tiết">
            <Button
              type="text"
              icon={<EyeOutlined style={{ color: '#52c41a' }} />}
              onClick={() => onView(record)}
            />
          </Tooltip>
          <Tooltip title="Chỉnh sửa">
            <Button
              type="text"
              icon={<EditOutlined style={{ color: '#faad14' }} />}
              onClick={() => onEdit(record)}
            />
          </Tooltip>
          <Popconfirm
            title="Xác nhận xóa khóa học?"
            onConfirm={() => onDelete(record)}
            disabled={record.studentNumber > 0}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
          >
            <Tooltip title={record.studentNumber > 0 ? 'Không thể xóa khóa học đã có học viên' : 'Xóa'}>
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                disabled={record.studentNumber > 0}
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Input
          placeholder="Tìm kiếm khóa học..."
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 250 }}
          allowClear
        />
        <Select
          placeholder="Giảng viên"
          style={{ width: 180 }}
          value={teacherFilter}
          onChange={setTeacherFilter}
          allowClear
        >
          {teachers.map((t) => (
            <Option key={t.id} value={t.name}>
              {t.name}
            </Option>
          ))}
        </Select>
        <Select
          placeholder="Trạng thái"
          style={{ width: 150 }}
          value={statusFilter}
          onChange={setStatusFilter}
          allowClear
        >
          <Option value="Đang mở">Đang mở</Option>
          <Option value="Đã kết thúc">Đã kết thúc</Option>
          <Option value="Tạm dừng">Tạm dừng</Option>
        </Select>
        <div style={{ flex: 1 }} />
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          Thêm khóa học
        </Button>
      </div>
      <Table
        dataSource={filteredCourses}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        bordered
        size="middle"
      />
    </div>
  );
};

export default CourseList;
