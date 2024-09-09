import React from 'react';
import { Card } from 'antd';

const CustomCard = ({ height, title, children, borderColor }) => {
  return (
    <Card 
      title={title}
      headStyle={{ borderBottom: 'none' }}
      className="rounded-xl"
      style={{ 
        border: `1px solid ${borderColor || 'white' }`, 
        height: height ? `${height}px` : 'auto' 
      }}
    >
      {children}
    </Card>
  );
};

export default CustomCard;
