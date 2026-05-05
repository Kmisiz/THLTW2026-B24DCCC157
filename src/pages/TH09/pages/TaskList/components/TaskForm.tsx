import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select, message } from 'antd';
import moment from 'moment';
import type { Task } from '../../../hooks/useTasks';

const { TextArea } = Input;

interface TaskFormProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (task: Omit<Task, 'id' | 'status'>) => void;
  task?: Task | null;
}

const TaskForm: React.FC<TaskFormProps> = ({ visible, onCancel, onSubmit, task }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (task) {
        form.setFieldsValue({
          ...task,
          deadline: task.deadline ? moment(task.deadline) : null,
        });
      } else {
        form.resetFields();
      }
    }
  }, [visible, task, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const taskData = {
        ...values,
        deadline: values.deadline ? values.deadline.format('YYYY-MM-DD') : '',
      };
      onSubmit(taskData);
      form.resetFields();
      message.success(task ? 'Cập nhật task thành công' : 'Thêm task thành công');
    });
  };

  return (
    <Modal
      title={task ? 'Chỉnh sửa task' : 'Thêm task mới'}
      visible={visible}
      onCancel={onCancel}
      onOk={handleSubmit}
      okText={task ? 'Cập nhật' : 'Thêm'}
      width={600}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="title"
          label="Tên task"
          rules={[{ required: true, message: 'Vui lòng nhập tên task' }]}
        >
          <Input placeholder="Nhập tên task" />
        </Form.Item>

        <Form.Item name="description" label="Mô tả">
          <TextArea rows={4} placeholder="Nhập mô tả" />
        </Form.Item>

        <Form.Item
          name="deadline"
          label="Deadline"
          rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}
        >
          <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
        </Form.Item>

        <Form.Item
          name="priority"
          label="Mức độ ưu tiên"
          rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên' }]}
        >
          <Select placeholder="Chọn mức độ ưu tiên">
            <Select.Option value=" Cao"> Cao</Select.Option>
            <Select.Option value="Trung bình">Trung bình</Select.Option>
            <Select.Option value="Thấp">Thấp</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="tag"
          label="Tag"
          rules={[{ required: true, message: 'Vui lòng nhập tag' }]}
        >
          <Input placeholder="Nhập tag (ví dụ: Design, Backend, Frontend)" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskForm;