import React, { useState, useMemo } from 'react';
import {
  Table,
  Button,
  Input,
  Select,
  Tag,
  Space,
  message,
} from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useTasks } from '../../hooks/useTasks';
import type {Task} from '../../hooks/useTasks';
import TaskForm from './components/TaskForm';

const { Option } = Select;

const TaskList: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const [formVisible, setFormVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchText.toLowerCase());
      const matchesStatus = !statusFilter || statusFilter === 'all' || task.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchText, statusFilter]);

  const handleAddTask = (taskData: Omit<Task, 'id' | 'status'>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
      message.success('Cập nhật task thành công');
    } else {
      addTask(taskData);
      message.success('Thêm task thành công');
    }
    setFormVisible(false);
    setEditingTask(null);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case ' Cao':
        return 'red';
      case 'Trung bình':
        return 'orange';
      case 'Thấp':
        return 'green';
      default:
        return 'default';
    }
  };

  const getStatusTag = (status: string) => {
    switch (status) {
      case 'todo':
        return <Tag color="gold">Cần làm</Tag>;
      case 'in-progress':
        return <Tag color="purple">Đang làm</Tag>;
      case 'completed':
        return <Tag color="green">Hoàn thành</Tag>;
      default:
        return <Tag>{status}</Tag>;
    }
  };

  const columns = [
    {
      title: 'Tên task',
      dataIndex: 'title',
      key: 'title',
      sorter: (a: Task, b: Task) => a.title.localeCompare(b.title),
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      key: 'deadline',
      sorter: (a: Task, b: Task) =>
        new Date(a.deadline).getTime() - new Date(b.deadline).getTime(),
    },
    {
      title: 'Mức độ ưu tiên',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: string) => (
        <Tag color={getPriorityColor(priority)}>{priority}</Tag>
      ),
    },
    {
      title: 'Tag',
      dataIndex: 'tag',
      key: 'tag',
      render: (tag: string) => <Tag>{tag}</Tag>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => getStatusTag(status),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      render: (_: unknown, record: Task) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setEditingTask(record);
              setFormVisible(true);
            }}
          >
            Sửa
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              deleteTask(record.id);
              message.success('Xóa task thành công');
            }}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Space wrap>
          <Input
            placeholder="Tìm kiếm theo tên"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 250 }}
            allowClear
          />
          <Select
            placeholder="Lọc theo trạng thái"
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 150 }}
            allowClear
          >
            <Option value="all">Tất cả</Option>
            <Option value="todo">Cần làm</Option>
            <Option value="in-progress">Đang làm</Option>
            <Option value="completed">Hoàn thành</Option>
          </Select>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingTask(null);
              setFormVisible(true);
            }}
          >
            Thêm task
          </Button>
        </Space>
      </div>
      <Table
        columns={columns}
        dataSource={filteredTasks}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
      <TaskForm
        visible={formVisible}
        onCancel={() => {
          setFormVisible(false);
          setEditingTask(null);
        }}
        onSubmit={handleAddTask}
        task={editingTask}
      />
    </div>
  );
};

export default TaskList;