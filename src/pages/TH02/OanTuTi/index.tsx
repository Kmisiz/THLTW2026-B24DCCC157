import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './index.less';

type Choice = 'bua' | 'bao' | 'keo';
type Result = 'win' | 'lose' | 'draw' | '';

const choices: { id: Choice; name: string; iconClass: string }[] = [
	{ id: 'bua', name: 'Búa', iconClass: 'bi bi-hammer' },
	{ id: 'bao', name: 'Bao', iconClass: 'bi bi-hand-thumbs-up' },
	{ id: 'keo', name: 'Kéo', iconClass: 'bi bi-scissors' },
];

const getIcon = (id: Choice) => choices.find((c) => c.id === id)?.iconClass;

const determineWinner = (player: Choice, computer: Choice): Result => {
	if (player === computer) return 'draw';
	if (
		(player === 'bua' && computer === 'keo') ||
		(player === 'bao' && computer === 'bua') ||
		(player === 'keo' && computer === 'bao')
	) {
		return 'win';
	}
	return 'lose';
};

const OanTuTi = () => {
	const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
	const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
	const [result, setResult] = useState<Result>('');
	const [score, setScore] = useState<{ win: number; lose: number; draw: number }>({ win: 0, lose: 0, draw: 0 });

	const play = (choice: Choice) => {
		const computer = choices[Math.floor(Math.random() * 3)].id;
		const outcome = determineWinner(choice, computer);

		setPlayerChoice(choice);
		setComputerChoice(computer);
		setResult(outcome);

		if (outcome) {
			setScore((prev) => ({
				...prev,
				[outcome]: prev[outcome] + 1,
			}));
		}
	};

	const reset = () => {
		setPlayerChoice(null);
		setComputerChoice(null);
		setResult('');
	};

	const getResultColor = () => {
		if (result === 'win') return '#22c55e';
		if (result === 'lose') return '#ef4444';
		return '#eab308';
	};

	return (
		<div className='container'>
			<h1 className='title'>Oản Tù Tì</h1>

			<div className='scoreBoard'>
				<div className='scoreItem'>
					<span className='scoreLabel'>Thắng</span>
					<span className='scoreValue' style={{ color: '#22c55e' }}>
						{score.win}
					</span>
				</div>
				<div className='scoreItem'>
					<span className='scoreLabel'>Hòa</span>
					<span className='scoreValue' style={{ color: '#eab308' }}>
						{score.draw}
					</span>
				</div>
				<div className='scoreItem'>
					<span className='scoreLabel'>Thua</span>
					<span className='scoreValue' style={{ color: '#ef4444' }}>
						{score.lose}
					</span>
				</div>
			</div>

			<div className='battleArea'>
				<div className='playerArea'>
					<h3>Bạn</h3>
					<div className='choiceDisplay'>
						{playerChoice ? <i className={`icon ${getIcon(playerChoice)}`} /> : <span className='placeholder'>?</span>}
					</div>
				</div>

				<div className='vs'>VS</div>

				<div className='playerArea'>
					<h3>Máy</h3>
					<div className='choiceDisplay'>
						{computerChoice ? (
							<i className={`icon ${getIcon(computerChoice)}`} />
						) : (
							<span className='placeholder'>?</span>
						)}
					</div>
				</div>
			</div>

			{result && (
				<div className='result' style={{ color: getResultColor() }}>
					{result === 'win' ? 'Bạn thắng! ' : result === 'lose' ? 'Bạn thua! ' : 'Hòa!'}
				</div>
			)}

			<div className='choices'>
				{choices.map((choice) => (
					<button key={choice.id} onClick={() => play(choice.id)} className='button'>
						<i className={`buttonIcon ${choice.iconClass}`} />
						<span>{choice.name}</span>
					</button>
				))}
			</div>

			{(playerChoice || computerChoice) && (
				<button onClick={reset} className='resetButton'>
					Chơi lại
				</button>
			)}
		</div>
	);
};

export default OanTuTi;
