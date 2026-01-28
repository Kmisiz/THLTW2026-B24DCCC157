import getProducts from '@/models/sanpham';
import type { PopconfirmProps } from 'antd';
import { Button, Form, Input, InputNumber, message, Modal, Popconfirm, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useEffect, useMemo, useState } from 'react';
import InputSearch from './components/InputSearch';
interface ProductItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const QuanLyKho = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [sanPham, setSanPham] = useState<ProductItem[]>([]);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState<ProductItem>();
  const success = () => {
    messageApi.open({
      type: 'success',
      content: isEdit ? 'Sửa sản phẩm thành công!' : 'Thêm sản phẩm thành công!',
    });
  };
  const confirm: PopconfirmProps['onConfirm'] = (e) => {
    console.log(e);
    messageApi.success('Xóa thành công');
  };
  const cancel: PopconfirmProps['onCancel'] = (e) => {
    console.log(e);
    messageApi.error('Hủy xóa');
  };

  useEffect(() => {
    const dataLocal = JSON.parse(localStorage.getItem('products_data') || '[]');
    if (!dataLocal?.length) {
      localStorage.setItem('products_data', JSON.stringify(getProducts));
      setSanPham(getProducts);
    } else {
      setSanPham(dataLocal);
    }
  }, []);

  const handleAdd = () => {
    setShowModal(true);
    setIsEdit(false);
    setSelectedRow(undefined);
  };

  const handleEdit = (record: ProductItem) => {
    setShowModal(true);
    setIsEdit(true);
    setSelectedRow(record);
  };

  const handleDelete = (record: ProductItem) => {
    const newData = sanPham.filter((item: ProductItem) => item.id !== record.id);
    localStorage.setItem('products_data', JSON.stringify(newData));
    setSanPham(newData);
  };
  const [keyword, setKeyword] = useState('');

  const filteredData = useMemo(() => {
    if (!keyword) return sanPham;

    return sanPham.filter(item => item.name.toLowerCase().includes(keyword.toLowerCase()));
  }, [keyword, sanPham]);
  const onFinish = (values: any) => {
    let newData: ProductItem[] = [];
    if (isEdit && selectedRow) {
      newData = sanPham.map((item: ProductItem) => (item.id === selectedRow.id ? { ...item, ...values } : item));
    } else {
      const newProduct = {
        ...values,
        id: Math.random().toString(36).substr(2, 9),
      };
      newData = [newProduct, ...sanPham];
    }
    localStorage.setItem('products_data', JSON.stringify(newData));
    setSanPham(newData);
    setShowModal(false);
    success();
  };

  const columns: ColumnsType<ProductItem> = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 80,
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => price?.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }),
      sorter: {
        compare: (a, b) => a.price - b.price,
        multiple: 2,
      },
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      sorter: {
        compare: (a, b) => a.quantity - b.quantity,
        multiple: 1,
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      align: 'center' as const,
      render: (_: any, record: ProductItem) => (
        <Space size='middle'>
          <Button type='primary' onClick={() => handleEdit(record)} block>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa mục này không?"
            onConfirm={(e) => {
              confirm(e);
              handleDelete(record);
            }}
            onCancel={cancel}
            okText="Có"
            cancelText="Không"
          >
            <Button danger>Xóa</Button>
          </Popconfirm>

        </Space>
      ),
    },
  ];

  return (
    <div>
      {contextHolder}
      <InputSearch onSearch={setKeyword} />
      <Button type='primary' onClick={handleAdd} style={{ marginBottom: 16 }}>
        Thêm mới
      </Button>

      <Table columns={columns} dataSource={filteredData} rowKey='id' pagination={{ pageSize: 10 }} />

      <Modal
        destroyOnClose
        footer={false}
        title={isEdit ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
        visible={showModal}
        onCancel={() => setShowModal(false)}
      >
        <Form layout='vertical' onFinish={onFinish} initialValues={selectedRow}>
          <Form.Item
            label='Tên sản phẩm'
            name='name'
            rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label='Giá' name='price' rules={[{ required: true, message: 'Vui lòng nhập giá!' }]}>
            <InputNumber style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item
            label='Số lượng'
            name='quantity'
            rules={[
              { required: true, message: 'Vui lòng nhập số lượng!' },
              { type: 'number', min: 0, message: 'Số lượng không được âm!' }
            ]}
          >
            <InputNumber style={{ width: '100%' }} min={1} />
          </Form.Item>
          <div style={{ textAlign: 'right', marginTop: 16 }}>
            <Space>
              <Button onClick={() => setShowModal(false)}>Hủy</Button>
              <Button type='primary' htmlType='submit'>
                {isEdit ? 'Lưu thay đổi' : 'Thêm mới'}
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default QuanLyKho;