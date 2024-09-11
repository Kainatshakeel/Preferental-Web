import React from "react";
import { Form, Input, Row, Col } from "antd";
import GaugeChart from "react-gauge-chart";

const CreditScoreForm = () => {
  const score = 674; // Example score

  return (
    <div className="max-w-xl mx-auto p-4">
      {/* Credit Score Header */}
      <div className="text-center mb-6">
        <div className="relative flex justify-center mb-4">
          <GaugeChart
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
          />
        </div>
      </div>

      {/* Form */}
      <Form layout="vertical">
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Form.Item
              className="font-bold text-[#515B6D] text-xs"
              label="Enquiries"
            >
              <Input placeholder="0" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              className="font text-red text-xs"
              label="Fraud Notices"
              style={{ color: "blue" }}
            >
              <Input placeholder="0" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              className="font-bold text-[#515B6D] text-xs"
              label="Loan Accounts"
            >
              <Input placeholder="0" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              className="font-bold text-[#515B6D] text-xs"
              label="Consumer Accounts"
            >
              <Input placeholder="5" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              className="font-bold text-[#515B6D] text-xs"
              label="Judgements"
            >
              <Input placeholder="0" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              className="font-bold text-[#515B6D] text-xs"
              label="Debt Review"
            >
              <Input placeholder="None" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              className="font-bold text-[#515B6D] text-xs"
              label="Court Notices"
            >
              <Input placeholder="0" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              className="font-bold text-[#515B6D] text-xs"
              label="Installments"
            >
              <Input
                placeholder="R 1 845.00"
                disabled
                className="bg-gray-100"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              className="font-bold text-[#515B6D] text-xs"
              label="Arrears"
            >
              <Input placeholder="R 0.00" disabled className="bg-gray-100" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              className="font-bold text-[#515B6D] text-xs"
              label="Total Debt"
            >
              <Input
                placeholder="R 28 324.00"
                disabled
                className="bg-gray-100"
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default CreditScoreForm;
