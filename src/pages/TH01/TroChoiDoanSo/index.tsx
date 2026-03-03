import { Button, Card, InputNumber, message, Space, Typography } from 'antd';
import { useEffect, useState } from 'react';

const { Title, Text } = Typography;

const TroChoiDoanSo = () => {
	const [secretNumber, setSecretNumber] = useState<number>(0);
	const [guess, setGuess] = useState<number | null>(null);
	const [attempts, setAttempts] = useState<number>(0);
	const [msg, setMsg] = useState<string>('');
	const [isGameOver, setIsGameOver] = useState<boolean>(false);
	const [hint, setHint] = useState<string>('');
	const maxChoices = 10;

	const generateNumber = () => {
		const num = Math.floor(Math.random() * 100) + 1;
		setSecretNumber(num);
		setAttempts(0);
		setGuess(null);
		setMsg('');
		setIsGameOver(false);
		setHint('');
	};

	useEffect(() => {
		generateNumber();
	}, []);

	const handleGuess = () => {
		if (guess === null) {
			message.warning('Vui lòng nhập số từ 1 đến 100!');
			return;
		}

		const newAttempts = attempts + 1;
		setAttempts(newAttempts);

		if (guess === secretNumber) {
			setMsg('Chúc mừng! Bạn đã đoán đúng!');
			setIsGameOver(true);
			setHint('');
		} else if (newAttempts >= maxChoices) {
			setMsg(`Bạn đã hết lượt! Số đúng là ${secretNumber}.`);
			setIsGameOver(true);
			setHint('');
		} else {
			if (guess < secretNumber) {
				setMsg('Bạn đoán quá thấp!');
				setHint('Hãy thử số lớn hơn!');
			} else {
				setMsg('Bạn đoán quá cao!');
				setHint('Hãy thử số nhỏ hơn!');
			}
		}
	};

	return (
		<Card
			title={
				<Title level={3} style={{ textAlign: 'center', margin: 0 }}>
					Trò Chơi Đoán Số
				</Title>
			}
			style={{ maxWidth: 500, margin: '0 auto' }}
		>
			<Space direction='vertical' size='large' style={{ width: '100%' }}>
				<Text type='secondary' style={{ display: 'block', textAlign: 'center' }}>
					Hãy đoán một số từ 1 đến 100
				</Text>

				<Space style={{ width: '100%', justifyContent: 'center' }}>
					<InputNumber
						placeholder='Nhập số (1-100)'
						value={guess}
						onChange={(value) => setGuess(value)}
						disabled={isGameOver}
						min={1}
						max={100}
						size='large'
						style={{ width: 200 }}
					/>
					<Button type='primary' onClick={handleGuess} disabled={isGameOver || guess === null} size='large'>
						Đoán
					</Button>
				</Space>

				{msg && (
					<Text
						type={isGameOver && guess === secretNumber ? 'success' : 'warning'}
						style={{ display: 'block', textAlign: 'center', fontSize: 16 }}
					>
						{msg}
					</Text>
				)}

				{hint && !isGameOver && (
					<Text type='secondary' style={{ display: 'block', textAlign: 'center' }}>
						Gợi ý: {hint}
					</Text>
				)}

				<div style={{ textAlign: 'center' }}>
					<Text>Số lần đoán: </Text>
					<Text strong>{attempts}</Text>
					<Text> / {maxChoices}</Text>
				</div>

				{isGameOver && (
					<Button type='primary' onClick={generateNumber} block size='large'>
						Chơi lại
					</Button>
				)}
			</Space>
		</Card>
	);
};

export default TroChoiDoanSo;
