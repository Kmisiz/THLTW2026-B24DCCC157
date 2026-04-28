import { sampleWorkouts, sampleHealthMetrics, sampleGoals } from '../types/data';

const STORAGE_KEYS = {
	WORKOUTS: 'th08_workouts',
	HEALTH_METRICS: 'th08_health_metrics',
	GOALS: 'th08_goals',
	EXERCISES: 'th08_exercises',
};

const generateId = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

const getItem = (key: string): any[] => {
	try {
		const data = localStorage.getItem(key);
		return data ? JSON.parse(data) : [];
	} catch {
		return [];
	}
};

const setItem = (key: string, data: any[]): void => {
	localStorage.setItem(key, JSON.stringify(data));
};

export const getWorkouts = () => getItem(STORAGE_KEYS.WORKOUTS);
export const setWorkouts = (data: any[]) => setItem(STORAGE_KEYS.WORKOUTS, data);
export const addWorkout = (workout: Omit<any, 'id'>) => {
	const workouts = getWorkouts();
	const newWorkout = { ...workout, id: generateId() };
	workouts.push(newWorkout);
	setWorkouts(workouts);
	return newWorkout;
};
export const updateWorkout = (id: string, data: any) => {
	const workouts = getWorkouts();
	const index = workouts.findIndex((w: any) => w.id === id);
	if (index !== -1) {
		workouts[index] = { ...workouts[index], ...data };
		setWorkouts(workouts);
	}
};
export const deleteWorkout = (id: string) => {
	const workouts = getWorkouts().filter((w: any) => w.id !== id);
	setWorkouts(workouts);
};

export const getHealthMetrics = () => getItem(STORAGE_KEYS.HEALTH_METRICS);
export const setHealthMetrics = (data: any[]) => setItem(STORAGE_KEYS.HEALTH_METRICS, data);
export const addHealthMetric = (metric: Omit<any, 'id' | 'bmi' | 'bmiCategory'>) => {
	const metrics = getHealthMetrics();
	const weight = metric.weight;
	const height = metric.height / 100;
	const bmi = weight / (height * height);
	let bmiCategory: string;
	if (bmi < 18.5) bmiCategory = 'Thiếu cân';
	else if (bmi < 25) bmiCategory = 'Bình thường';
	else if (bmi < 30) bmiCategory = 'Thừa cân';
	else bmiCategory = 'Béo phì';
	const newMetric = { ...metric, id: generateId(), bmi: Math.round(bmi * 10) / 10, bmiCategory };
	metrics.push(newMetric);
	setHealthMetrics(metrics);
	return newMetric;
};
export const updateHealthMetric = (id: string, data: any) => {
	const metrics = getHealthMetrics();
	const index = metrics.findIndex((m: any) => m.id === id);
	if (index !== -1) {
		const weight = data.weight ?? metrics[index].weight;
		const height = (data.height ?? metrics[index].height) / 100;
		const bmi = weight / (height * height);
		let bmiCategory: string;
		if (bmi < 18.5) bmiCategory = 'Thiếu cân';
		else if (bmi < 25) bmiCategory = 'Bình thường';
		else if (bmi < 30) bmiCategory = 'Thừa cân';
		else bmiCategory = 'Béo phì';
		metrics[index] = { ...metrics[index], ...data, bmi: Math.round(bmi * 10) / 10, bmiCategory };
		setHealthMetrics(metrics);
	}
};
export const deleteHealthMetric = (id: string) => {
	const metrics = getHealthMetrics().filter((m: any) => m.id !== id);
	setHealthMetrics(metrics);
};

export const getGoals = () => getItem(STORAGE_KEYS.GOALS);
export const setGoals = (data: any[]) => setItem(STORAGE_KEYS.GOALS, data);
export const addGoal = (goal: Omit<any, 'id'>) => {
	const goals = getGoals();
	const newGoal = { ...goal, id: generateId() };
	goals.push(newGoal);
	setGoals(goals);
	return newGoal;
};
export const updateGoal = (id: string, data: any) => {
	const goals = getGoals();
	const index = goals.findIndex((g: any) => g.id === id);
	if (index !== -1) {
		goals[index] = { ...goals[index], ...data };
		if (goals[index].currentValue >= goals[index].targetValue) {
			goals[index].status = 'Đã đạt';
		}
		setGoals(goals);
	}
};
export const deleteGoal = (id: string) => {
	const goals = getGoals().filter((g: any) => g.id !== id);
	setGoals(goals);
};

const defaultExercises = [
	{
		id: 'ex1',
		name: 'Burpee',
		muscleGroup: 'Full Body',
		difficulty: 'Khó',
		description: 'Bài tập toàn thân kết hợp squat, plank và nhảy',
		instructions:
			'1. Đứng thẳng, tay bên hông\n2. Ngồi xuống, tay chạm sàn\n3. Chuyển sang tư thế plank\n4. Làm 1 push-up\n5. Nhảy chân về tay\n6. Nhảy lên cao, tay giơ lên trời',
		caloriesPerHour: 800,
	},
	{
		id: 'ex2',
		name: 'Squat',
		muscleGroup: 'Legs',
		difficulty: 'Dễ',
		description: 'Bài tập cho cơ đùi trước và mông',
		instructions:
			'1. Đứng rộng bằng vai\n2. Hạ người xuống như ngồi ghế\n3. Giữ lưng thẳng, gối hướng ra ngoài\n4. Đứng lên trở về vị trí ban đầu',
		caloriesPerHour: 350,
	},
	{
		id: 'ex3',
		name: 'Push-up',
		muscleGroup: 'Chest',
		difficulty: 'Trung bình',
		description: 'Bài tập cho ngực, vai và tay',
		instructions:
			'1. Tư thế plank, tay rộng hơn vai\n2. Hạ người xuống, khuỷu tay góc 90 độ\n3. Đẩy người lên trở về vị trí ban đầu\n4. Lặp lại',
		caloriesPerHour: 400,
	},
	{
		id: 'ex4',
		name: 'Plank',
		muscleGroup: 'Core',
		difficulty: 'Dễ',
		description: 'Bài tập giữ thân, tăng sức bền cơ bụng',
		instructions:
			'1. Tư thế chống tay (hoặc plank thẳng tay)\n2. Giữ thân thẳng từ đầu đến gót chân\n3. Giữ nền 30-60 giây\n4. Hít thở đều đặn',
		caloriesPerHour: 250,
	},
	{
		id: 'ex5',
		name: 'Lunge',
		muscleGroup: 'Legs',
		difficulty: 'Trung bình',
		description: 'Bài tập cho đùi trước, đùi sau và mông',
		instructions:
			'1. Đứng thẳng\n2. Bước một chân về trước, gối góc 90 độ\n3. Hạ người xuống\n4. Đứng lên, đổi chân\n5. Lặp lại',
		caloriesPerHour: 380,
	},
	{
		id: 'ex6',
		name: 'Mountain Climber',
		muscleGroup: 'Full Body',
		difficulty: 'Trung bình',
		description: 'Bài tập cardio, đốt calo nhanh',
		instructions:
			'1. Tư thế plank\n2. Gối một chân lên ngực\n3. Nhanh chóng đổi chân\n4. Tiếp tục như đang chạy bằng chân trên không',
		caloriesPerHour: 550,
	},
	{
		id: 'ex7',
		name: 'Pull-up',
		muscleGroup: 'Back',
		difficulty: 'Khó',
		description: 'Bài tập cho lưng và tay',
		instructions:
			'1. Nắm thanh xà, tay rộng bằng vai\n2. Kéo người lên cao bằng sức tay và lưng\n3. Cằm qua thanh xà\n4. Hạ người xuống từ từ\n5. Lặp lại',
		caloriesPerHour: 450,
	},
	{
		id: 'ex8',
		name: 'Deadlift',
		muscleGroup: 'Back',
		difficulty: 'Khó',
		description: 'Bài tập cho toàn thân, tập trung lưng dưới',
		instructions:
			'1. Đứng rộng bằng vai, tay cầm tạ\n2. Hạ tạ xuống, giữ lưng thẳng\n3. Kéo tạ lên bằng sức lưng và chân\n4. Giữ ngực hướng lên trước\n5. Hạ tạ xuống từ từ',
		caloriesPerHour: 500,
	},
	{
		id: 'ex9',
		name: 'Shoulder Press',
		muscleGroup: 'Shoulders',
		difficulty: 'Trung bình',
		description: 'Bài tập cho vai',
		instructions:
			'1. Đứng hoặc ngồi, tay cầm tạ ngang vai\n2. Đẩy tạ lên cao\n3. Giơ thẳng tay trên đầu\n4. Hạ tạ xuống từ từ\n5. Lặp lại',
		caloriesPerHour: 300,
	},
	{
		id: 'ex10',
		name: 'Bicep Curl',
		muscleGroup: 'Arms',
		difficulty: 'Dễ',
		description: 'Bài tập cho cơ tay',
		instructions:
			'1. Đứng, tay cầm tạ, lòng bàn tay hướng ra ngoài\n2. Giữ khuỷu tay sát thân\n3. Cuộn tạ lên cao\n4. Hạ tạ xuống từ từ\n5. Lặp lại',
		caloriesPerHour: 200,
	},
	{
		id: 'ex11',
		name: 'Crunches',
		muscleGroup: 'Core',
		difficulty: 'Dễ',
		description: 'Bài tập cơ bụng',
		instructions:
			'1. Nằm ngửa, gối co, tay đặt sau đầu\n2. Nâng vai lên khỏi sàn\n3. Co bụng đưa lưng lên\n4. Hạ xuống từ từ\n5. Lặp lại',
		caloriesPerHour: 280,
	},
	{
		id: 'ex12',
		name: 'Yoga Sun Salutation',
		muscleGroup: 'Full Body',
		difficulty: 'Trung bình',
		description: 'Chuỗi động tác yoga toàn thân',
		instructions:
			'1. Tư thế namaste\n2. Giơ tay lên, ngửa ra sau\n3. Gập người xuống, chạm sàn\n4. Bước chân về plank\n5. Hạ người xuống\n6. Đẩy người lên, ngửa ra sau\n7. Gập người lại\n8. Trở về tư thế namaste',
		caloriesPerHour: 300,
	},
];

export const getExercises = () => {
	const exercises = getItem(STORAGE_KEYS.EXERCISES);
	if (exercises.length === 0) {
		setItem(STORAGE_KEYS.EXERCISES, defaultExercises);
		return defaultExercises;
	}
	return exercises;
};
export const setExercises = (data: any[]) => setItem(STORAGE_KEYS.EXERCISES, data);
export const addExercise = (exercise: Omit<any, 'id'>) => {
	const exercises = getExercises();
	const newExercise = { ...exercise, id: generateId() };
	exercises.push(newExercise);
	setExercises(exercises);
	return newExercise;
};
export const updateExercise = (id: string, data: any) => {
	const exercises = getExercises();
	const index = exercises.findIndex((e: any) => e.id === id);
	if (index !== -1) {
		exercises[index] = { ...exercises[index], ...data };
		setExercises(exercises);
	}
};
export const deleteExercise = (id: string) => {
	const exercises = getExercises().filter((e: any) => e.id !== id);
	setExercises(exercises);
};

export const initSampleData = () => {
	setWorkouts(sampleWorkouts);
	setHealthMetrics(sampleHealthMetrics);
	setGoals(sampleGoals);

	const exercises = getExercises();
	if (exercises.length === 0) {
		setItem(STORAGE_KEYS.EXERCISES, defaultExercises);
	}
};
