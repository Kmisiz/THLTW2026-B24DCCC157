import React from 'react';
import { useTasks, Task } from './hooks/useTasks';

export { useTasks, Task };

const TH09App: React.FC = (props: any) => {
  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      {props.children}
    </div>
  );
};

export default TH09App;