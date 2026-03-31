import { LoadingOutlined, PlusOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, DatePicker, Form, Input, message, Switch, Upload } from 'antd';
import React, { useEffect, useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface ClubFormProps {
  form: any;
}

const ClubForm: React.FC<ClubFormProps> = ({ form }) => {
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | undefined>();

  useEffect(() => {
    const currentAvatar = form.getFieldValue('avatar');
    setPreviewImage(currentAvatar);
  }, [form]);

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ indent: '-1' }, { indent: '+1' }],
      ['link', 'image'],
      ['clean'],
    ],
  };

  const formats = ['header', 'bold', 'italic', 'underline', 'list', 'ordered', 'bullet', 'indent', 'link', 'image'];

  const getBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('Bạn chỉ có thể tải lên tệp ảnh!');
      return Upload.LIST_IGNORE;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('Kích thước ảnh phải nhỏ hơn 2MB!');
      return Upload.LIST_IGNORE;
    }
    return true;
  };

  const handleCustomRequest = async (options: any) => {
    const { file, onSuccess, onError } = options;
    setLoading(true);
    try {
      const base64 = await getBase64(file as File);
      setPreviewImage(base64);
      form.setFieldsValue({ avatar: base64 });
      setLoading(false);
      onSuccess?.('ok');
    } catch (err) {
      setLoading(false);
      message.error('Lỗi khi tải ảnh');
      onError?.(err);
    }
  };

  return (
    <Form form={form} layout='vertical'>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px', background: '#f5f5f5', padding: '15px', borderRadius: '12px' }}>
        <div style={{ position: 'relative', width: 100, height: 100 }}>
          <Avatar
            size={100}
            src={previewImage}
            icon={loading ? <LoadingOutlined /> : <UserOutlined />}
            style={{
              border: '2px solid #fff',
              backgroundColor: '#e6e6e6',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          />
          <Upload
            name='avatar'
            showUploadList={false}
            beforeUpload={beforeUpload}
            customRequest={handleCustomRequest}
          >
            <div
              style={{
                position: 'absolute',
                bottom: -5,
                right: -5,
                background: '#1890ff',
                color: '#fff',
                borderRadius: '50%',
                width: 32,
                height: 32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                border: '2px solid #fff'
              }}
            >
              <PlusOutlined style={{ fontSize: 16 }} />
            </div>
          </Upload>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '4px' }}>Ảnh đại diện câu lạc bộ</div>
          <div style={{ color: '#8c8c8c', fontSize: '12px' }}>
            Dung lượng tối đa 2MB. Hỗ trợ JPG, PNG, WEBP. <br />
            Ảnh được lưu trực tiếp vào trình duyệt của bạn.
          </div>
          <Form.Item
            name='avatar'
            rules={[{ required: true, message: 'Vui lòng chọn ảnh đại diện' }]}
            style={{ margin: 0, height: 0, visibility: 'hidden' }}
          >
            <Input />
          </Form.Item>
        </div>
      </div>

      <Form.Item
        label='Tên câu lạc bộ'
        name='name'
        rules={[{ required: true, message: 'Vui lòng nhập tên câu lạc bộ' }]}
      >
        <Input placeholder="Nhập tên câu lạc bộ" />
      </Form.Item>

      <Form.Item
        label='Ngày thành lập'
        name='establishedDate'
        rules={[{ required: true, message: 'Vui lòng chọn ngày thành lập' }]}
      >
        <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
      </Form.Item>

      <Form.Item
        label='Mô tả'
        name='description'
        rules={[
          {
            required: true,
            validator: (_, value) => {
              if (!value || value.replace(/<(.|\n)*?>/g, '').trim().length === 0) {
                return Promise.reject('Vui lòng nhập mô tả');
              }
              return Promise.resolve();
            }
          }
        ]}
        style={{ marginBottom: '40px' }}
      >
        <ReactQuill theme='snow' modules={modules} formats={formats} style={{ height: 150 }} placeholder="Nhập mô tả câu lạc bộ..." />
      </Form.Item>

      <Form.Item
        label='Chủ nhiệm CLB'
        name='leader'
        rules={[{ required: true, message: 'Vui lòng nhập tên chủ nhiệm' }]}
      >
        <Input placeholder="Nhập tên chủ nhiệm" />
      </Form.Item>

      <Form.Item label='Trạng thái hoạt động' name='isActive' valuePropName='checked' initialValue={true}>
        <Switch checkedChildren='Hoạt động' unCheckedChildren='Ngừng hoạt động' />
      </Form.Item>

      <Form.Item
        label='Chi tiết hoạt động'
        name='activities'
        dependencies={['isActive']}
        style={{ marginBottom: '40px' }}
      >
        {({ getFieldValue }) =>
          getFieldValue('isActive') ? (
            <ReactQuill theme='snow' modules={modules} formats={formats} style={{ height: 150 }} placeholder="Liệt kê các hoạt động chính..." />
          ) : null
        }
      </Form.Item>
    </Form>
  );
};

export default ClubForm;
