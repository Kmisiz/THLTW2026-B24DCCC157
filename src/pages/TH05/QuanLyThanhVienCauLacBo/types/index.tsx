export interface IClubMember {
  id?: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  address: string;
  schoolId: string;
  club: string;
  status: 'Approved';
  joinDate?: string;
  reason?: string;
}
