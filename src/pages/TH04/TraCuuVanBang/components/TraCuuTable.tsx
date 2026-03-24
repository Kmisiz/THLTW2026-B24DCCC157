import { Col, Divider, Row, Table } from 'antd';
import React from 'react';
import type { SearchResultItem, ThuocTinhDisplay } from '../types';

interface TraCuuTableProps {
  data: SearchResultItem[];
  thuocTinhList: ThuocTinhDisplay[];
}

const TraCuuTable: React.FC<TraCuuTableProps> = ({ data, thuocTinhList }) => {
  const uniqueYears = Array.from(new Set(data.map((item) => item.namVanBang))).sort((a, b) => b - a);
  const yearFilters = uniqueYears.map((year) => ({ text: String(year), value: year }));

  const defaultColumns = [
    { title: 'Số vào sổ', dataIndex: 'soVaoSo', key: 'soVaoSo', width: 100, sorter: (a: SearchResultItem, b: SearchResultItem) => a.soVaoSo - b.soVaoSo },
    {
      title: 'Số hiệu VB',
      dataIndex: 'soHieuVanBang',
      key: 'soHieuVanBang',
      width: 150,
      filterSearch: true,
      filters: Array.from(new Set(data.map(item => item.soHieuVanBang))).map(s => ({ text: s, value: s })),
      onFilter: (value: any, record: SearchResultItem) => record.soHieuVanBang.includes(value as string),
    },
    { title: 'Mã SV', dataIndex: 'maSinhVien', key: 'maSinhVien', width: 120, filterSearch: true },
    { title: 'Họ tên', dataIndex: 'hoTen', key: 'hoTen', filterSearch: true },
    { title: 'Ngày sinh', dataIndex: 'ngaySinh', key: 'ngaySinh', width: 120 },
  ];

  const dynamicColumns = thuocTinhList.map((tt) => ({
    title: tt.tenThuocTinh,
    dataIndex: tt.id,
    key: tt.id,
    width: 150,
    render: (value: string | number) => value || '-',
  }));

  const fixedColumns = [
    { title: 'Số QĐ', dataIndex: 'soQuyetDinh', key: 'soQuyetDinh', width: 120 },
    {
      title: 'Năm VB',
      dataIndex: 'namVanBang',
      key: 'namVanBang',
      width: 100,
      filters: yearFilters,
      onFilter: (value: any, record: SearchResultItem) => record.namVanBang === value,
      sorter: (a: SearchResultItem, b: SearchResultItem) => a.namVanBang - b.namVanBang,
    },
  ];

  return (
    <Table
      columns={[...defaultColumns, ...dynamicColumns, ...fixedColumns]}
      dataSource={data}
      rowKey='id'
      pagination={{ pageSize: 10 }}
      scroll={{ x: 1200 }}
      expandable={{
        expandedRowRender: (record) => (
          <div style={{ margin: 0 }}>
            <h4>Thông tin chi tiết văn bằng</h4>
            <Row gutter={[16, 8]}>
              <Col span={12}>
                <p>
                  <strong>Số vào sổ:</strong> {record.soVaoSo}
                </p>
                <p>
                  <strong>Số hiệu VB:</strong> {record.soHieuVanBang}
                </p>
                <p>
                  <strong>Mã SV:</strong> {record.maSinhVien}
                </p>
                <p>
                  <strong>Họ tên:</strong> {record.hoTen}
                </p>
                <p>
                  <strong>Ngày sinh:</strong> {record.ngaySinh}
                </p>
              </Col>
              <Col span={12}>
                <p>
                  <strong>Số QĐ:</strong> {record.soQuyetDinh}
                </p>
                <p>
                  <strong>Ngày ban hành:</strong> {record.ngayBanHanh}
                </p>
                <p>
                  <strong>Trích yếu:</strong> {record.trichYeu}
                </p>
                <p>
                  <strong>Sổ VB:</strong> Năm {record.namVanBang}
                </p>
              </Col>
            </Row>
            {thuocTinhList.length > 0 && (
              <>
                <Divider />
                <h4>Thông tin bổ sung:</h4>
                <Row gutter={[16, 8]}>
                  {thuocTinhList.map((tt) => (
                    <Col key={tt.id} span={12}>
                      <p>
                        <strong>{tt.tenThuocTinh}:</strong> {(record as Record<string, unknown>)[tt.id] || '-'}
                      </p>
                    </Col>
                  ))}
                </Row>
              </>
            )}
          </div>
        ),
      }}
    />
  );
};

export default TraCuuTable;
