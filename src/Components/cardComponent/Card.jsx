import React from 'react';
import { Card } from 'antd';

const CustomCard = ({ title, children, borderColor }) => {
  return (
    <Card 
      title={title}
      headStyle={{ borderBottom: 'none' }}
      className=" rounded-xl"
      style={{ border: `1px solid ${borderColor}` }}
    >
      {children}
    </Card>
  );
};

export default CustomCard;
