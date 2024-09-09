// import { Form, Button, Radio } from "antd";
// import { useState } from "react";

// const RegisterForm = () => {
//   const [selectedType, setSelectedType] = useState("");

//   const handleSelection = (e) => {
//     setSelectedType(e.target.value);
//   };

//   const handleContinue = () => {
//     console.log("Continue button clicked");
//   };

//   return (
//     <Form
//       name="register"
//       initialValues={{ remember: true }}
//       onFinish={(values) => {
//         console.log("Form Submitted:", values);
//       }}
//       onFinishFailed={(errorInfo) => {
//         console.log("Failed:", errorInfo);
//       }}
//     >
//       {/* Form Item to validate Radio.Group */}
//       <Form.Item
//         name="userType"
//         rules={[
//           {
//             required: true,
//             message: "Please select one!",
//           },
//         ]}
//       >
//         <Radio.Group
//           onChange={handleSelection}
//           value={selectedType}
//           className="w-full"
//         >
//           {/* Landlord Radio Button */}
//           <Radio.Button
//             value="Landlord"
//             className={`h-16 w-full p-4 rounded-lg text-center ${selectedType === "Landlord" ? "bg-blue-500 text-white" : "bg-gray-100"}`}
//           >
//             Landlord
//           </Radio.Button>

//           {/* Tenant Radio Button */}
//           <Radio.Button
//             value="Tenant"
//             className={`h-16 w-full p-4 rounded-lg text-center ${selectedType === "Tenant" ? "bg-blue-500 text-white" : "bg-gray-100"}`}
//           >
//             Tenant
//           </Radio.Button>

//           {/* Agent Radio Button */}
//           <Radio.Button
//             value="Agent"
//             className={`h-16 w-full p-4 rounded-lg text-center ${selectedType === "Agent" ? "bg-blue-500 text-white" : "bg-gray-100"}`}
//           >
//             Agent
//           </Radio.Button>
//         </Radio.Group>
//       </Form.Item>

//       {/* Continue Button */}
//       <Form.Item>
//         <Button
//           type="primary"
//           htmlType="submit"
//           className="w-full h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 border-none"
//           onClick={handleContinue}
//         >
//           Continue
//         </Button>
//       </Form.Item>
//     </Form>
//   );
// };

// export default RegisterForm;
