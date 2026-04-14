import { Button, Card, Descriptions, Divider, message, Modal, Tabs, Tag } from 'antd';
import { useEffect, useState } from 'react';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';
import { DEFAULT_COURSES, LIST_TEACHERS } from './types/data';
import { KhoaHoc } from './types/types';

const { TabPane } = Tabs;

const STORAGE_KEY = 'online_courses_data';

const CourseManagement = () => {
  const [courses, setCourses] = useState<KhoaHoc[]>([]);
  const [searchText, setSearchText] = useState('');
  const [teacherFilter, setTeacherFilter] = useState<string | undefined>(undefined);
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCourse, setEditingCourse] = useState<KhoaHoc | undefined>(undefined);

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [viewingCourse, setViewingCourse] = useState<KhoaHoc | undefined>(undefined);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setCourses(JSON.parse(stored));
      } catch (error) {
        setCourses(DEFAULT_COURSES);
      }
    } else {
      setCourses(DEFAULT_COURSES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_COURSES));
    }
  }, []);

  const saveToStorage = (updatedCourses: KhoaHoc[]) => {
    setCourses(updatedCourses);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCourses));
  };

  const handleAdd = () => {
    setEditingCourse(undefined);
    setIsModalVisible(true);
  };

  const handleEdit = (record: KhoaHoc) => {
    setEditingCourse(record);
    setIsModalVisible(true);
  };

  const handleView = (record: KhoaHoc) => {
    setViewingCourse(record);
    setIsViewModalVisible(true);
  };

  const handleDelete = (record: KhoaHoc) => {
    if (record.studentNumber > 0) {
      message.error('Không thể xóa khóa học đã có học viên tham gia!');
      return;
    }
    const updated = courses.filter((c) => c.id !== record.id);
    saveToStorage(updated);
    message.success('Đã xóa khóa học thành công!');
  };

  const handleSave = (values: KhoaHoc) => {
    let updated: KhoaHoc[];
    if (editingCourse) {
      updated = courses.map((c) => (c.id === editingCourse.id ? { ...values, id: editingCourse.id } : c));
      message.success('Cập nhật khóa học thành công!');
    } else {
      const newCourse = { ...values, id: Math.random().toString(36).substr(2, 9) };
      updated = [...courses, newCourse];
      message.success('Thêm khóa học mới thành công!');
    }
    saveToStorage(updated);
    setIsModalVisible(false);
  };

  const getStatusColor = (state: string) => {
    if (state === 'Đang mở') return 'green';
    if (state === 'Đã kết thúc') return 'red';
    return 'orange';
  };

  return (
    <div style={{ padding: '24px' }}>
      <Card style={{ borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Tabs defaultActiveKey="courses">
          <TabPane tab="Quản lý khóa học" key="courses">
            <CourseList
              courses={courses}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onView={handleView}
              onDelete={handleDelete}
              searchText={searchText}
              setSearchText={setSearchText}
              teacherFilter={teacherFilter}
              setTeacherFilter={setTeacherFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              teachers={LIST_TEACHERS}
            />
          </TabPane>
        </Tabs>
      </Card>

      <Modal
        title={editingCourse ? 'Sửa khóa học' : 'Thêm khóa học'}
        visible={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingCourse(undefined);
        }}
        footer={null}
        width={850}
        destroyOnClose
        centered
      >
        <div style={{ paddingTop: '10px' }}>
          <CourseForm
            initialValues={editingCourse}
            onSave={handleSave}
            onCancel={() => setIsModalVisible(false)}
            existingCourseNames={courses.map((c) => c.courseName)}
          />
        </div>
      </Modal>

      <Modal
        title="Chi tiết khóa học"
        visible={isViewModalVisible}
        onCancel={() => setIsViewModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsViewModalVisible(false)}>Đóng</Button>
        ]}
        width={800}
        centered
      >
        {viewingCourse && (
          <div style={{ padding: '10px 0' }}>
            <Descriptions title="Thông tin cơ bản" bordered column={2}>
              <Descriptions.Item label="Tên khóa học" span={2}>
                <span style={{ fontWeight: 'bold', color: '#1890ff' }}>{viewingCourse.courseName}</span>
              </Descriptions.Item>
              <Descriptions.Item label="Giảng viên">{viewingCourse.teacher}</Descriptions.Item>
              <Descriptions.Item label="Trạng thái">
                <Tag color={getStatusColor(viewingCourse.state)}>{viewingCourse.state}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Số lượng học viên">
                <Tag color="blue">{viewingCourse.studentNumber} học viên</Tag>
              </Descriptions.Item>
            </Descriptions>

            <Divider orientation="left">Mô tả khóa học</Divider>
            <Card type="inner" bodyStyle={{ maxHeight: '400px', overflowY: 'auto' }}>
              <div
                className="course-description-view"
                dangerouslySetInnerHTML={{ __html: viewingCourse.description || '<p>Chưa có mô tả cho khóa học này.</p>' }}
              />
            </Card>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CourseManagement;
