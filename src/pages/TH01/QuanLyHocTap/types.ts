export interface Subject {
	id: string;
	name: string;
}

export interface StudySession {
	id: string;
	subjectId: string;
	date: string;
	time: string;
	duration: number;
	content: string;
	notes: string;
}

export interface MonthlyGoal {
	id: string;
	subjectId: string;
	month: string;
	targetMinutes: number;
}
