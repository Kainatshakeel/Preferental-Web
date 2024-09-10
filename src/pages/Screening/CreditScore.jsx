import React from 'react';
import { Form, Input, Row, Col } from 'antd';
import GaugeChart from 'react-gauge-chart';
import GaugeComponent from 'react-gauge-component';
const CreditScoreForm = () => {
  const score = 674; // Example score

  return (
    <div className="max-w-xl mx-auto p-4">
      {/* Credit Score Header */}
      <div className="text-center mb-6">

      <div className="relative flex justify-center mb-4">
  <GaugeComponent
    id="gauge-component4"
    type="semicircle"
    minValue={0} // Set the minimum value
    maxValue={1000} // Set the maximum value to something higher than 276
    arc={{
      gradient: true, // Enable gradient
      width: 0.15, // Adjust the width of the arc
      padding: 0, // Remove any padding between sub-arcs
      subArcs: [
        {
          limit: 115,
          color: '#ED110E',
          showTick: false
        },
        {
          limit: 237,
          color: '#B8421A',
          showTick: false
        },
        {
          limit: 315,
          color: '#896E25',
          showTick: false
        },
        {
          limit: 358,
          color: '#6F862B',
          showTick: false
        },
        {
          limit: 415,
          color: 'green',
          showTick: false
        },
        {
          limit: 540,
          color: '#5F962F',
          showTick: false
        },
        {
          limit: 640,
          color: '#33BE39',
          showTick: false
        },
        
        {
          limit: 700,
          color: '#36BC38',
          showTick: false
        },
         {
          limit: 740,
          color: '#1988FE',
          showTick: false
        },
        { color: '#E8E9F1' }
      ],
      cornerRadius: 1, // Customize corner radius if needed
    }}
    pointer={{
      type: "blob", // Use the blob pointer type
      animationDelay: 0, // No delay for the animation
      elastic: true, // Optional: Enable elastic effect
    
    }}
    value={674}
    labels={{
      valueLabel: {
        formatTextValue: (value) => `${value}`, // Display the value without percentage
        style: {
          fontSize: "50px",
          fill: "#59606E",
          fontWeight: 600,
          textShadow: "none", // Remove any text shadow
          filter: "none" // Remove any filter that might cause shadow-like effects
        },
        hide: false // Ensure the value label is visible
      },
      tickLabels: {
        hideMinMax: true // Hide the minimum and maximum labels
      }
    }}
  />
</div>

      </div>

      {/* Form */}
      <Form layout="vertical">
        <Row gutter={[16, 16]}>
          <Col span={12}>
          <Form.Item
  label="Enquiries"
  labelCol={{ span: 24 }}
  labelAlign="left"
  className="font-bold text-[#515B6D] text-xs"
>
  <Input placeholder="0" disabled className="bg-gray-100" />
</Form.Item>

          </Col>
          <Col span={12}>
            <Form.Item className='font-bold text-[#515B6D] text-xs' label="Fraud Notices">
              <Input placeholder="0" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item className='font-bold text-[#515B6D] text-xs' label="Loan Accounts">
              <Input placeholder="0" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item className='font-bold text-[#515B6D] text-xs' label="Consumer Accounts">
              <Input placeholder="5" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item className='font-bold text-[#515B6D] text-xs' label="Judgements">
              <Input placeholder="0" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item className='font-bold text-[#515B6D] text-xs' label="Debt Review">
              <Input placeholder="None" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item className='font-bold text-[#515B6D] text-xs' label="Court Notices">
              <Input placeholder="0" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item className='font-bold text-[#515B6D] text-xs' label="Installments">
              <Input placeholder="R 1 845.00" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item className='font-bold text-[#515B6D] text-xs' label="Arrears">
              <Input placeholder="R 0.00" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item className='font-bold text-[#515B6D] text-xs' label="Total Debt">
              <Input placeholder="R 28 324.00" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default CreditScoreForm;




