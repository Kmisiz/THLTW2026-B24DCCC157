import { Button, Form, Input, InputNumber, Select } from 'antd';
import React from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { LIST_TEACHERS } from '../types/data';
import type { KhoaHoc } from '../types/types';
import './../styles/CourseForm.less';

const { Option } = Select;

interface CourseFormProps {
  initialValues?: KhoaHoc;
  onSave: (values: KhoaHoc) => void;
  onCancel: () => void;
  existingCourseNames: string[];
}

const CourseForm: React.FC<CourseFormProps> = ({ initialValues, onSave, onCancel, existingCourseNames }) => {

  const [form] = Form.useForm();

  const isEdit = !!initialValues;

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'image', 'code-block'],
      ['clean'],
    ],
  };

  const formats = [
    'header',
    'bold',
    'italic',
    'underline',
    'strike',
    'list',
    'bullet',
    'link',
    'image',
    'code-block',
  ];

  const handleFinish = (values: any) => {
    onSave({
      ...initialValues,
      ...values,
      id: initialValues?.id || Math.random().toString(36).substr(2, 9),
    });
  };

  return (
    <div className="course-form-container">
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFinish={handleFinish}
        scrollToFirstError
      >
        <Form.Item
          label="Tên khóa học"
          name="courseName"
          rules={[
            { required: true, message: 'Vui lòng nhập tên khóa học' },
            { max: 100, message: 'Tên khóa học tối đa 100 ký tự' },
            () => ({
              validator(_, value) {
                if (!value) return Promise.resolve();
                const isDuplicate = existingCourseNames.some(
                  (name) => name.toLowerCase() === value.toLowerCase() && name !== initialValues?.courseName,
                );
                if (isDuplicate) {
                  return Promise.reject(new Error('Tên khóa học đã tồn tại, vui lòng chọn tên khác'));
                }
                return Promise.resolve();
              },
            }),
          ]}
        >
          <Input placeholder="Nhập tên khóa học (Tối đa 100 ký tự)" maxLength={100} showCount />
        </Form.Item>

        <Form.Item
          label="Giảng viên"
          name="teacher"
          rules={[{ required: true, message: 'Vui lòng chọn giảng viên' }]}
        >
          <Select placeholder="Chọn giảng viên từ danh sách" allowClear>
            {LIST_TEACHERS.map((teacher) => (
              <Option key={teacher.id} value={teacher.name}>
                {teacher.name}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="Số lượng học viên"
          name="studentNumber"
          rules={[
            { required: true, message: 'Vui lòng nhập số lượng học viên' },
            { type: 'number', min: 1, message: 'Số lượng học viên phải lớn hơn 0' },
          ]}
        >
          <InputNumber style={{ width: '100%' }} placeholder="Nhập số lượng học viên dự kiến" />
        </Form.Item>

        <Form.Item
          label="Trạng thái khóa học"
          name="state"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái khóa học' }]}
        >
          <Select placeholder="Chọn trạng thái">
            <Option value="Đang mở">Đang mở</Option>
            <Option value="Đã kết thúc">Đã kết thúc</Option>
            <Option value="Tạm dừng">Tạm dừng</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="Mô tả khóa học"
          name="description"
          rules={[
            {
              required: true,
              validator: (_, value) => {
                if (!value || value.replace(/<(.|\n)*?>/g, '').trim().length === 0) {
                  return Promise.reject('Vui lòng nhập nội dung mô tả khóa học');
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <ReactQuill
            theme="snow"
            modules={modules}
            formats={formats}
            placeholder="Nhập chi tiết mô tả khóa học bằng định dạng HTML..."
          />
        </Form.Item>

        <div className="form-footer">
          <Button onClick={onCancel}>Hủy bỏ</Button>
          <Button type="primary" htmlType="submit">
            {isEdit ? 'Cập nhật khóa học' : 'Tạo khóa học mới'}
          </Button>
        </div>
      </Form>
    </div>
  );
};


export default CourseForm;
