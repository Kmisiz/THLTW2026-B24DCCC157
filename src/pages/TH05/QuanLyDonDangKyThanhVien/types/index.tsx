export type RegistrationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface IRejectionReason {
	id?: string;
	reason: string;
	timestamp?: string;
	admin?: string;
}

export interface IMemberRegistration {
	id?: string;
	name: string;
	email: string;
	phone: string;
	gender: string;
	address: string;
	schoolId: string;
	club: string;
	reason: string;
	status: RegistrationStatus;
	notes: string;
	rejectionReasons?: IRejectionReason[];
	createdAt?: string;
	updatedAt?: string;
}
