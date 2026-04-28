export interface IWorkout {
	id: string;
	date: string;
	exerciseType: 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
	duration: number;
	calories: number;
	note: string;
	status: 'Hoàn thành' | 'Bỏ lỡ';
}

export interface IHealthMetric {
	id: string;
	date: string;
	weight: number;
	height: number;
	bmi: number;
	bmiCategory: 'Thiếu cân' | 'Bình thường' | 'Thừa cân' | 'Béo phì';
	heartRate: number;
	sleepHours: number;
}

export interface IGoal {
	id: string;
	name: string;
	type: 'Giảm cân' | 'Tăng cơ' | 'Cải thiện sức bền' | 'Khác';
	targetValue: number;
	currentValue: number;
	deadline: string;
	status: 'Đang thực hiện' | 'Đã đạt' | 'Đã hủy';
}

export interface IExercise {
	id: string;
	name: string;
	muscleGroup: 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';
	difficulty: 'Dễ' | 'Trung bình' | 'Khó';
	description: string;
	instructions: string;
	caloriesPerHour: number;
}

export interface DashboardStats {
	totalWorkoutsThisMonth: number;
	totalCaloriesBurned: number;
	currentStreak: number;
	goalCompletion: number;
}

export type WorkoutType = 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
export type GoalType = 'Giảm cân' | 'Tăng cơ' | 'Cải thiện sức bền' | 'Khác';
export type MuscleGroup = 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';
export type Difficulty = 'Dễ' | 'Trung bình' | 'Khó';

export * from './data';
