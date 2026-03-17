import { message, Modal, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import ServiceForm from './components/ServiceForm';
import ServiceList from './components/ServiceList';
import { Employee, initialEmployees, initialServices, Service } from './types';
const { TabPane } = Tabs;

const QuanLyNhanVienVaDichVu = () => {
	const [activeTab, setActiveTab] = useState('employees');
	const [searchText, setSearchText] = useState('');
	const [messageApi, contextHolder] = message.useMessage();

	const [employees, setEmployees] = useState<Employee[]>([]);
	const [services, setServices] = useState<Service[]>([]);

	const [employeeModalVisible, setEmployeeModalVisible] = useState(false);
	const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
	const [serviceModalVisible, setServiceModalVisible] = useState(false);
	const [editingService, setEditingService] = useState<Service | null>(null);

	useEffect(() => {
		const savedEmployees = localStorage.getItem('employees_data');
		if (savedEmployees) {
			const parsed = JSON.parse(savedEmployees);
			if (Array.isArray(parsed) && parsed.length > 0) {
				setEmployees(parsed);
			} else {
				setEmployees(initialEmployees);
				localStorage.setItem('employees_data', JSON.stringify(initialEmployees));
			}
		} else {
			setEmployees(initialEmployees);
			localStorage.setItem('employees_data', JSON.stringify(initialEmployees));
		}

		const savedServices = localStorage.getItem('services_data');
		if (savedServices) {
			const parsed = JSON.parse(savedServices);
			if (Array.isArray(parsed) && parsed.length > 0) {
				setServices(parsed);
			} else {
				setServices(initialServices);
				localStorage.setItem('services_data', JSON.stringify(initialServices));
			}
		} else {
			setServices(initialServices);
			localStorage.setItem('services_data', JSON.stringify(initialServices));
		}
	}, []);

	const saveEmployees = (newData: Employee[]) => {
		setEmployees(newData);
		localStorage.setItem('employees_data', JSON.stringify(newData));
	};

	const saveServices = (newData: Service[]) => {
		setServices(newData);
		localStorage.setItem('services_data', JSON.stringify(newData));
	};

	const handleAddEmployee = () => {
		setEditingEmployee(null);
		setEmployeeModalVisible(true);
	};

	const handleEditEmployee = (employee: Employee) => {
		setEditingEmployee(employee);
		setEmployeeModalVisible(true);
	};

	const handleDeleteEmployee = (id: string) => {
		Modal.confirm({
			title: 'Xác nhận xóa',
			content: 'Bạn có chắc chắn muốn xóa nhân viên này?',
			okText: 'Xóa',
			okType: 'danger',
			cancelText: 'Hủy',
			onOk: () => {
				const newEmployees = employees.filter((e) => e.id !== id);
				saveEmployees(newEmployees);
				messageApi.success('Xóa nhân viên thành công');
			},
		});
	};

	const handleSubmitEmployee = (values: Employee) => {
		if (editingEmployee) {
			const newEmployees = employees.map((e) => (e.id === editingEmployee.id ? values : e));
			saveEmployees(newEmployees);
			messageApi.success('Cập nhật nhân viên thành công');
		} else {
			saveEmployees([...employees, values]);
			messageApi.success('Thêm nhân viên thành công');
		}
		setEmployeeModalVisible(false);
		setEditingEmployee(null);
	};

	const handleAddService = () => {
		setEditingService(null);
		setServiceModalVisible(true);
	};

	const handleEditService = (service: Service) => {
		setEditingService(service);
		setServiceModalVisible(true);
	};

	const handleDeleteService = (id: string) => {
		Modal.confirm({
			title: 'Xác nhận xóa',
			content: 'Bạn có chắc chắn muốn xóa dịch vụ này?',
			okText: 'Xóa',
			okType: 'danger',
			cancelText: 'Hủy',
			onOk: () => {
				const newServices = services.filter((s) => s.id !== id);
				saveServices(newServices);
				messageApi.success('Xóa dịch vụ thành công');
			},
		});
	};

	const handleSubmitService = (values: Service) => {
		if (editingService) {
			const newServices = services.map((s) => (s.id === editingService.id ? values : s));
			saveServices(newServices);
			messageApi.success('Cập nhật dịch vụ thành công');
		} else {
			saveServices([...services, values]);
			messageApi.success('Thêm dịch vụ thành công');
		}
		setServiceModalVisible(false);
		setEditingService(null);
	};

	return (
		<div style={{ padding: '24px' }}>
			{contextHolder}
			<Tabs
				activeKey={activeTab}
				onChange={(key) => {
					setActiveTab(key);
					setSearchText('');
				}}
			>
				<TabPane tab='Quản lý nhân viên' key='employees'>
					<EmployeeList
						employees={employees}
						services={services}
						onAdd={handleAddEmployee}
						onEdit={handleEditEmployee}
						onDelete={handleDeleteEmployee}
						searchText={searchText}
						setSearchText={setSearchText}
					/>
				</TabPane>
				<TabPane tab='Quản lý dịch vụ' key='services'>
					<ServiceList
						services={services}
						onAdd={handleAddService}
						onEdit={handleEditService}
						onDelete={handleDeleteService}
						searchText={searchText}
						setSearchText={setSearchText}
					/>
				</TabPane>
			</Tabs>

			<Modal
				visible={employeeModalVisible}
				onCancel={() => {
					setEmployeeModalVisible(false);
					setEditingEmployee(null);
				}}
				footer={null}
				width={700}
				title={editingEmployee ? 'Sửa nhân viên' : 'Thêm nhân viên'}
			>
				<EmployeeForm
					employee={editingEmployee}
					services={services}
					onSubmit={handleSubmitEmployee}
					onCancel={() => {
						setEmployeeModalVisible(false);
						setEditingEmployee(null);
					}}
				/>
			</Modal>

			<Modal
				visible={serviceModalVisible}
				onCancel={() => {
					setServiceModalVisible(false);
					setEditingService(null);
				}}
				footer={null}
				title={editingService ? 'Sửa dịch vụ' : 'Thêm dịch vụ'}
			>
				<ServiceForm
					service={editingService}
					onSubmit={handleSubmitService}
					onCancel={() => {
						setServiceModalVisible(false);
						setEditingService(null);
					}}
				/>
			</Modal>
		</div>
	);
};

export default QuanLyNhanVienVaDichVu;
