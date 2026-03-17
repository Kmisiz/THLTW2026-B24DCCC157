import React, { useState, useEffect } from 'react';
import { Tabs, Modal, message } from 'antd';
import AppointmentForm from './components/AppointmentForm';
import AppointmentList from './components/AppointmentList';
import {
	Appointment,
	AppointmentStatus,
	AppointmentFormState,
	generateId,
	calculateEndTime,
	getAppointmentsFromStorage,
	saveAppointmentsToStorage,
} from './types';
import {
	Employee as EmployeeType,
	Service as ServiceType,
	initialEmployees,
	initialServices,
} from '../QuanLyNhanVienVaDichVu/types';

const { TabPane } = Tabs;

const QuanLyLichHen: React.FC = () => {
	const [appointments, setAppointments] = useState<Appointment[]>([]);
	const [employees, setEmployees] = useState<EmployeeType[]>([]);
	const [services, setServices] = useState<ServiceType[]>([]);
	const [modalVisible, setModalVisible] = useState(false);
	const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
	const [formState, setFormState] = useState<AppointmentFormState>({
		date: '',
		time: '',
		employeeId: '',
		serviceId: '',
		customerName: '',
		customerPhone: '',
	});

	useEffect(() => {
		const savedEmployees = localStorage.getItem('employees_data');
		if (savedEmployees) {
			const parsed = JSON.parse(savedEmployees);
			if (Array.isArray(parsed) && parsed.length > 0) {
				setEmployees(parsed);
			} else {
				setEmployees(initialEmployees);
			}
		} else {
			setEmployees(initialEmployees);
		}

		const savedServices = localStorage.getItem('services_data');
		if (savedServices) {
			const parsed = JSON.parse(savedServices);
			if (Array.isArray(parsed) && parsed.length > 0) {
				setServices(parsed);
			} else {
				setServices(initialServices);
			}
		} else {
			setServices(initialServices);
		}

		setAppointments(getAppointmentsFromStorage());
	}, []);

	const saveAppointments = (newData: Appointment[]) => {
		setAppointments(newData);
		saveAppointmentsToStorage(newData);
	};

	const getFilteredAppointments = (status: string): Appointment[] => {
		if (status === 'all') return appointments;
		return appointments.filter((appt) => appt.status === status);
	};

	const checkConflict = (
		date: string,
		time: string,
		endTime: string,
		employeeId: string,
		excludeId?: string,
	): boolean => {
		return appointments.some((appt) => {
			if (appt.id === excludeId) return false;
			if (appt.date !== date) return false;
			if (appt.employeeId !== employeeId) return false;

			const apptStart = parseInt(appt.time.replace(':', ''));
			const apptEnd = parseInt(appt.endTime.replace(':', ''));
			const newStart = parseInt(time.replace(':', ''));
			const newEnd = parseInt(endTime.replace(':', ''));

			return (newStart >= apptStart && newStart < apptEnd) || (newEnd > apptStart && newEnd <= apptEnd);
		});
	};

	const handleAdd = () => {
		setEditingAppointment(null);
		setFormState({
			date: '',
			time: '',
			employeeId: '',
			serviceId: '',
			customerName: '',
			customerPhone: '',
		});
		setModalVisible(true);
	};

	const handleEdit = (appointment: Appointment) => {
		setEditingAppointment(appointment);
		setFormState({
			date: appointment.date,
			time: appointment.time,
			employeeId: appointment.employeeId,
			serviceId: appointment.serviceId,
			customerName: appointment.customerName,
			customerPhone: appointment.customerPhone,
		});
		setModalVisible(true);
	};

	const handleSubmit = (values: AppointmentFormState) => {
		const { date, time, employeeId, serviceId, customerName, customerPhone } = values;
		const employee = employees.find((e) => e.id === employeeId);
		const service = services.find((s) => s.id === serviceId);

		if (!service) {
			message.error('Không tìm thấy dịch vụ');
			return;
		}

		const endTime = calculateEndTime(time, service.duration);

		if (checkConflict(date, time, endTime, employeeId, editingAppointment?.id)) {
			message.error('Nhân viên đã có lịch hẹn vào thời gian này. Vui lòng chọn thời gian khác.');
			return;
		}

		if (editingAppointment) {
			const updatedAppointments = appointments.map((appt) =>
				appt.id === editingAppointment.id
					? {
							...appt,
							date,
							time,
							endTime,
							employeeId,
							employeeName: employee?.name || '',
							serviceId,
							serviceName: service.name,
							serviceDuration: service.duration,
							servicePrice: service.price,
							customerName,
							customerPhone,
					  }
					: appt,
			);
			saveAppointments(updatedAppointments);
			message.success('Cập nhật lịch hẹn thành công');
		} else {
			const newAppointment: Appointment = {
				id: generateId(),
				date,
				time,
				endTime,
				employeeId,
				employeeName: employee?.name || '',
				serviceId,
				serviceName: service.name,
				serviceDuration: service.duration,
				servicePrice: service.price,
				customerName,
				customerPhone,
				status: 'pending',
			};
			saveAppointments([...appointments, newAppointment]);
			message.success('Đặt lịch thành công');
		}

		setModalVisible(false);
		setFormState({
			date: '',
			time: '',
			employeeId: '',
			serviceId: '',
			customerName: '',
			customerPhone: '',
		});
		setEditingAppointment(null);
	};

	const handleDelete = (id: string) => {
		Modal.confirm({
			title: 'Xác nhận xóa',
			content: 'Bạn có chắc chắn muốn xóa lịch hẹn này?',
			okText: 'Xóa',
			okType: 'danger',
			cancelText: 'Hủy',
			onOk: () => {
				const newAppointments = appointments.filter((appt) => appt.id !== id);
				saveAppointments(newAppointments);
				message.success('Xóa lịch hẹn thành công');
			},
		});
	};

	const handleStatusChange = (id: string, status: AppointmentStatus) => {
		const updatedAppointments = appointments.map((appt) => (appt.id === id ? { ...appt, status } : appt));
		saveAppointments(updatedAppointments);
		message.success('Cập nhật trạng thái thành công');
	};

	const handleCancel = () => {
		setModalVisible(false);
		setFormState({
			date: '',
			time: '',
			employeeId: '',
			serviceId: '',
			customerName: '',
			customerPhone: '',
		});
		setEditingAppointment(null);
	};

	return (
		<div style={{ padding: '24px' }}>
			<Tabs defaultActiveKey='all'>
				<TabPane tab='Tất cả lịch hẹn' key='all'>
					<AppointmentList
						appointments={getFilteredAppointments('all')}
						onAdd={handleAdd}
						onEdit={handleEdit}
						onDelete={handleDelete}
						onStatusChange={handleStatusChange}
					/>
				</TabPane>
				<TabPane tab='Chờ duyệt' key='pending'>
					<AppointmentList
						appointments={getFilteredAppointments('pending')}
						onAdd={handleAdd}
						onEdit={handleEdit}
						onDelete={handleDelete}
						onStatusChange={handleStatusChange}
					/>
				</TabPane>
				<TabPane tab='Đã xác nhận' key='confirmed'>
					<AppointmentList
						appointments={getFilteredAppointments('confirmed')}
						onAdd={handleAdd}
						onEdit={handleEdit}
						onDelete={handleDelete}
						onStatusChange={handleStatusChange}
					/>
				</TabPane>
				<TabPane tab='Hoàn thành' key='completed'>
					<AppointmentList
						appointments={getFilteredAppointments('completed')}
						onAdd={handleAdd}
						onEdit={handleEdit}
						onDelete={handleDelete}
						onStatusChange={handleStatusChange}
					/>
				</TabPane>
				<TabPane tab='Đã hủy' key='cancelled'>
					<AppointmentList
						appointments={getFilteredAppointments('cancelled')}
						onAdd={handleAdd}
						onEdit={handleEdit}
						onDelete={handleDelete}
						onStatusChange={handleStatusChange}
					/>
				</TabPane>
			</Tabs>

			<Modal
				visible={modalVisible}
				onCancel={handleCancel}
				footer={null}
				title={editingAppointment ? 'Cập nhật lịch hẹn' : 'Đặt lịch hẹn mới'}
				width={500}
			>
				<AppointmentForm
					formState={formState}
					employees={employees}
					services={services}
					onSubmit={handleSubmit}
					onCancel={handleCancel}
				/>
			</Modal>
		</div>
	);
};

export default QuanLyLichHen;
