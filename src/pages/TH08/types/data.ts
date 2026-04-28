import { IWorkout, IHealthMetric, IGoal, IExercise } from '.';

export const sampleWorkouts: Omit<IWorkout, 'id'>[] = [
	{
		date: '2026-04-28',
		exerciseType: 'Cardio',
		duration: 45,
		calories: 350,
		note: 'Chạy bộ ngoài trời',
		status: 'Hoàn thành',
	},
	{
		date: '2026-04-27',
		exerciseType: 'Strength',
		duration: 60,
		calories: 280,
		note: 'Tập gym ngực, tay',
		status: 'Hoàn thành',
	},
	{
		date: '2026-04-26',
		exerciseType: 'Yoga',
		duration: 30,
		calories: 120,
		note: 'Yoga buổi sáng',
		status: 'Hoàn thành',
	},
	{
		date: '2026-04-25',
		exerciseType: 'HIIT',
		duration: 25,
		calories: 300,
		note: 'Tabata intervals',
		status: 'Hoàn thành',
	},
	{
		date: '2026-04-24',
		exerciseType: 'Cardio',
		duration: 40,
		calories: 320,
		note: 'Đạp xe',
		status: 'Hoàn thành',
	},
	{
		date: '2026-04-23',
		exerciseType: 'Strength',
		duration: 55,
		calories: 250,
		note: 'Tập gym chân',
		status: 'Bỏ lỡ',
	},
	{
		date: '2026-04-22',
		exerciseType: 'Cardio',
		duration: 50,
		calories: 400,
		note: 'Chạy bộ trong phòng',
		status: 'Hoàn thành',
	},
	{
		date: '2026-04-21',
		exerciseType: 'Yoga',
		duration: 45,
		calories: 180,
		note: 'Vinyasa flow',
		status: 'Hoàn thành',
	},
];

export const sampleHealthMetrics: Omit<IHealthMetric, 'id'>[] = [
	{
		date: '2026-04-28',
		weight: 72,
		height: 175,
		bmi: 23.5,
		bmiCategory: 'Bình thường',
		heartRate: 68,
		sleepHours: 7,
	},
	{
		date: '2026-04-21',
		weight: 73,
		height: 175,
		bmi: 23.8,
		bmiCategory: 'Bình thường',
		heartRate: 70,
		sleepHours: 6.5,
	},
	{
		date: '2026-04-14',
		weight: 74,
		height: 175,
		bmi: 24.2,
		bmiCategory: 'Bình thường',
		heartRate: 72,
		sleepHours: 7,
	},
	{
		date: '2026-04-07',
		weight: 75,
		height: 175,
		bmi: 24.5,
		bmiCategory: 'Bình thường',
		heartRate: 74,
		sleepHours: 6,
	},
	{
		date: '2026-03-31',
		weight: 76,
		height: 175,
		bmi: 24.8,
		bmiCategory: 'Bình thường',
		heartRate: 75,
		sleepHours: 6,
	},
];

export const sampleGoals: Omit<IGoal, 'id'>[] = [
	{
		name: 'Giảm 3kg',
		type: 'Giảm cân',
		targetValue: 3,
		currentValue: 1.5,
		deadline: '2026-05-31',
		status: 'Đang thực hiện',
	},
	{
		name: 'Tập 20 buổi/tháng',
		type: 'Cải thiện sức bền',
		targetValue: 20,
		currentValue: 12,
		deadline: '2026-04-30',
		status: 'Đang thực hiện',
	},
	{
		name: 'Tăng cơ tay',
		type: 'Tăng cơ',
		targetValue: 5,
		currentValue: 2,
		deadline: '2026-06-30',
		status: 'Đang thực hiện',
	},
	{
		name: 'Chạy 5km trong 30p',
		type: 'Cải thiện sức bền',
		targetValue: 30,
		currentValue: 32,
		deadline: '2026-05-15',
		status: 'Đã đạt',
	},
];

export const sampleExercises: Omit<IExercise, 'id'>[] = [
	{
		name: 'Burpee',
		muscleGroup: 'Full Body',
		difficulty: 'Khó',
		description: 'Bài tập toàn thân kết hợp squat, plank và nhảy',
		instructions:
			'1. Đứng thẳng, tay bên hông\n2. Ngồi xuống, tay chạm sàn\n3. Chuyển sang tư thế plank\n4. Làm 1 push-up\n5. Nhảy chân về tay\n6. Nhảy lên cao, tay giơ lên trời\n7. Lặp lại',
		caloriesPerHour: 800,
	},
	{
		name: 'Squat',
		muscleGroup: 'Legs',
		difficulty: 'Dễ',
		description: 'Bài tập cho cơ đùi trước và mông',
		instructions:
			'1. Đứng rộng bằng vai\n2. Hạ người xuống như ngồi ghế\n3. Giữ lưng thẳng, gối hướng ra ngoài\n4. Đứng lên trở về vị trí ban đầu\n5. Lặp lại',
		caloriesPerHour: 350,
	},
	{
		name: 'Push-up',
		muscleGroup: 'Chest',
		difficulty: 'Trung bình',
		description: 'Bài tập cho ngực, vai và tay',
		instructions:
			'1. Tư thế plank, tay rộng hơn vai\n2. Hạ người xuống, khuỷu tay góc 90 độ\n3. Đẩy người lên trở về vị trí ban đầu\n4. Lặp lại',
		caloriesPerHour: 400,
	},
	{
		name: 'Plank',
		muscleGroup: 'Core',
		difficulty: 'Dễ',
		description: 'Bài tập giữ thân, tăng sức bền cơ bụng',
		instructions:
			'1. Tư thế chống tay (hoặc plank thẳng tay)\n2. Giữ thân thẳng từ đầu đến gót chân\n3. Giữ nền 30-60 giây\n4. Hít thở đều đặn',
		caloriesPerHour: 250,
	},
	{
		name: 'Lunge',
		muscleGroup: 'Legs',
		difficulty: 'Trung bình',
		description: 'Bài tập cho đùi trước, đùi sau và mông',
		instructions:
			'1. Đứng thẳng\n2. Bước một chân về trước, gối góc 90 độ\n3. Hạ người xuống\n4. Đứng lên, đổi chân\n5. Lặp lại',
		caloriesPerHour: 380,
	},
	{
		name: 'Mountain Climber',
		muscleGroup: 'Full Body',
		difficulty: 'Trung bình',
		description: 'Bài tập cardio, đốt calo nhanh',
		instructions:
			'1. Tư thế plank\n2. Gối một chân lên ngực\n3. Nhanh chóng đổi chân\n4. Tiếp tục như đang chạy bằng chân trên không\n5. Duy trì tốc độ cao',
		caloriesPerHour: 550,
	},
	{
		name: 'Pull-up',
		muscleGroup: 'Back',
		difficulty: 'Khó',
		description: 'Bài tập cho lưng và tay',
		instructions:
			'1. Nắm thanh xà, tay rộng bằng vai\n2. Kéo người lên cao bằng sức tay và lưng\n3. Cằm qua thanh xà\n4. Hạ người xuống từ từ\n5. Lặp lại',
		caloriesPerHour: 450,
	},
	{
		name: 'Deadlift',
		muscleGroup: 'Back',
		difficulty: 'Khó',
		description: 'Bài tập cho toàn thân, tập trung lưng dưới',
		instructions:
			'1. Đứng rộng bằng vai, tay cầm tạ\n2. Hạ tạ xuống, giữ lưng thẳng\n3. Kéo tạ lên bằng sức lưng và chân\n4. Giữ ngực hướng lên trước\n5. Hạ tạ xuống từ từ',
		caloriesPerHour: 500,
	},
	{
		name: 'Shoulder Press',
		muscleGroup: 'Shoulders',
		difficulty: 'Trung bình',
		description: 'Bài tập cho vai',
		instructions:
			'1. Đứng hoặc ngồi, tay cầm tạ ngang vai\n2. Đẩy tạ lên cao\n3. Giơ thẳng tay trên đầu\n4. Hạ tạ xuống từ từ\n5. Lặp lại',
		caloriesPerHour: 300,
	},
	{
		name: 'Bicep Curl',
		muscleGroup: 'Arms',
		difficulty: 'Dễ',
		description: 'Bài tập cho cơ tay',
		instructions:
			'1. Đứng, tay cầm tạ, lòng bàn tay hướng ra ngoài\n2. Giữ khuỷu tay sát thân\n3. Cuộn tạ lên cao\n4. Hạ tạ xuống từ từ\n5. Lặp lại',
		caloriesPerHour: 200,
	},
	{
		name: 'Crunches',
		muscleGroup: 'Core',
		difficulty: 'Dễ',
		description: 'Bài tập cơ bụng',
		instructions:
			'1. Nằm ngửa, gối co, tay đặt sau đầu\n2. Nâng vai lên khỏi sàn\n3. Co bụng đưa lưng lên\n4. Hạ xuống từ từ\n5. Lặp lại',
		caloriesPerHour: 280,
	},
	{
		name: 'Yoga Sun Salutation',
		muscleGroup: 'Full Body',
		difficulty: 'Trung bình',
		description: 'Chuỗi động tác yoga toàn thân',
		instructions:
			'1. Tư thế namaste\n2. Giơ tay lên, ngửa ra sau\n3. Gập người xuống, chạm sàn\n4. Bước chân về plank\n5. Hạ người xuống\n6. Đẩy người lên, ngửa ra sau\n7. Gập người lại\n8. Trở về tư thế namaste',
		caloriesPerHour: 300,
	},
];
