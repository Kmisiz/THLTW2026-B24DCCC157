import React from 'react';

const TH07Layout: React.FC = (props: any) => {
  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      {/* Umi 3 passes sub-routes as children to the layout component */}
      {props.children}
    </div>
  );
};

export default TH07Layout;
