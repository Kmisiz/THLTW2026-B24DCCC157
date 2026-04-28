import React, { useEffect } from 'react';
import { initSampleData } from './utils/storage';

const TH08Layout: React.FC = (props: any) => {
	useEffect(() => {
		initSampleData();
	}, []);

	return <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>{props.children}</div>;
};

export default TH08Layout;
