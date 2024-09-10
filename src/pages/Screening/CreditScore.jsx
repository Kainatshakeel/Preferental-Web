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
  id="unique-gauge-id"
  className="custom-gauge"
  style={{ width: '100%' }} // Adjust width as needed
  radial // This will set the gauge to radial mode
  value={674} // Set the value to 276
  minValue={0} // Set the minimum value
  maxValue={1000} // Set the maximum value to something higher than 276
  arc={{
    subArcs: [
      {
        limit: 100,
        color: '#EA4228',
        showTick: false
      },
      {
        limit: 250,
        color: '#F58B19',
        showTick: false
      },
     
      {
        limit: 450,
        color: '#F5CD19' ,
        showTick: false
      },
      {
        limit: 650,
        color: '#EA4228',
        showTick: false
      },
      {
        limit: 850,
        color:  '#F9FC16' ,
        showTick: false
      },
      {
        limit: 950,
        color:  '#5BE12C' ,
        showTick: false
      },
    ],
    cornerRadius: 7, // Customize corner radius if needed
    emptyColor: '#E8E9F1', // Blue color for the unfilled portion
  }}

 
  labels={{
    valueLabel: {
      formatTextValue: (value) => `${value}`, // Display the value without percentage
      style: { fontSize: "35px", fill: "#59606E", }, // Customize label style
      hide: false // Ensure the value label is visible
    },
    tickLabels: {
      hideMinMax: true // Hide the minimum and maximum labels
    }
  }}
/>

          {/* <GaugeChart
            id="gauge-chart"
            nrOfLevels={40} 
            colors={["#FF5F6D", "#FFC371", "#00C9FF", "#92FE9D"]} 
            arcWidth={0.2}
            percent={score / 1000} 
            needleColor="#345243"
            needleBaseColor="#000000"
            hideText={false}
            arcPadding={0.02}
            cornerRadius={1} 
            textColor="#000000"
            formatTextValue={() => `${score}`} // Format the text in the center
          /> */}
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




