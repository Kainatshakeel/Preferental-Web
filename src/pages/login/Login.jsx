import React, { useState } from "react";
import { Button, Checkbox, Form, Input, Radio } from "antd";
import { AppleFilled } from "@ant-design/icons";
import TextField from "@mui/material/TextField";
import { image } from "../../assets/image";
import CustomInput from "../../Components/Textfield";
import { styled } from "@mui/material/styles";

// const CustomTextField = styled(TextField)({
//   "& .MuiOutlinedInput-root": {
//     borderRadius: "8px",
//   },
// });

const Login = () => {
  const [form] = Form.useForm();
  const [isLogin, setIsLogin] = useState(true);
  const [selectedType, setSelectedType] = useState(null);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [radioError, setRadioError] = useState(false);

  const handleSelection = (e) => {
    setSelectedType(e.target.value);
    setRadioError(false); // Reset error when user selects an option
  };

  const handleContinue = () => {
    if (!selectedType) {
      setRadioError(true);
    } else {
      setShowDetailsForm(true);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row max-h-auto min-h-screen">
      <div className="flex-1 bg-gradient-to-b from-[#2BBDF2] to-[#1988FE] flex items-center justify-center sm:h-screen h-full lg:h-auto">
        <div>
          <img
            src={image.LogoWhite}
            alt="Preferental"
            className="w-52 md:w-[400px] lg:h-[100px] h-24 lg:w-[250px]"
          />
        </div>
      </div>

      <div className="flex-1 flex justify-center lg:items-center sm:items-start p-10 bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF] m-0">
        {/* <div className="w-[23vw] bg-white h-lg:w-[22vw] h-md:w-[33vw] h-sm:w-[25vw] h-sm:h-[60vh]  px-10 py-5 rounded-lg shadow-lg"> */}
        <div className="w-[380px] bg-white h-auto  px-10 py-5 rounded-lg shadow-lg">
          <div className="bg-[#E2E8F0] p-1 rounded-full mb-3 h-12 flex justify-between">
            <button
              className={`w-1/2 text-center py-2 font-lato font-semibold rounded-full transition-colors duration-300 ${
                isLogin
                  ? "bg-white border border-[#2BBDF2] text-[#1988FE]"
                  : "text-gray-500"
              }`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`w-1/2 text-center py-2 outline-2 rounded-full font-lato font-semibold transition-colors duration-300 ${
                !isLogin
                  ? "bg-white border border-[#2BBDF2] text-[#1988FE]"
                  : "text-gray-500"
              }`}
              onClick={() => setIsLogin(false)} // Reset the form on Register click
            >
              Register
            </button>
          </div>

          {isLogin ? (
            <form
              className="font-lato"
              name="login"
              // initialValues={{ remember: true }}
              // onFinish={(values) => {
              //   console.log("Form Submitted:", values);
              //   form.resetFields();
              // }}
              // onFinishFailed={(errorInfo) => {
              //   console.log("Failed:", errorInfo);
              // }}
            >
              <div>
                <CustomInput
                  label="Email"
                  error
                  helperText="Incorrect entry."
                  size="small"
                />
              </div>

              <div>
                <CustomInput
                  size="small"
                  error
                  helperText="Incorrect entry."
                  label="Password"
                />
              </div>

              <div className="flex justify-between mb-4 items-center">
                <Form.Item
                  name="remember"
                  valuePropName="unchecked"
                  className="border border-[#2BBDF2]"
                  noStyle
                >
                  <Checkbox className="text-xs">Remember me</Checkbox>
                </Form.Item>
                <a
                  href="#"
                  className="font-lato text-[#2BBDF2] text-xs hover:underline"
                >
                  Forgot Password?
                </a>
              </div>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="w-full h-10 -mb-4 rounded-lg bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] border-none"
                >
                  Login
                </Button>
              </Form.Item>

              {/* Divider for Social Login */}
              <div className="text-center text-gray-500 flex flex-col-3 text-xs p-1 mb-3">
                <hr
                  className="m-auto"
                  style={{ borderTop: "1px solid #d9d9d9", width: "80px" }}
                />
                or login with
                <hr
                  className="m-auto"
                  style={{ borderTop: "1px solid #d9d9d9", width: "80px" }}
                />
              </div>

              {/* Social Login Buttons */}
              <div className="flex justify-center gap-4 mb-4">
                <Button
                  shape="round"
                  icon={
                    <img src={image.Google} alt="Google" className="w-6 h-6" />
                  }
                  className="w-full text-xs font-lato h-14 h-sm:h-12"
                >
                  Google
                </Button>
                <Button
                  shape="round"
                  icon={<AppleFilled style={{ fontSize: "20px" }} />}
                  className="w-full text-xs font-lato h-14 h-sm:h-12"
                >
                  Apple
                </Button>
              </div>
            </form>
          ) : (
            // <form
            //   className="font-lato"
            //   name="login"
            //   initialValues={{ remember: true }}
            //   onFinish={(values) => {
            //     console.log("Form Submitted:", values);
            //     form.resetFields();
            //   }}
            //   onFinishFailed={(errorInfo) => {
            //     console.log("Failed:", errorInfo);
            //   }}
            // >
            //   <Form.Item
            //     name="email"
            //     className="mb-2"
            //     rules={[
            //       {
            //         required: true,
            //         message: "Please enter your email!",
            //       },
            //     ]}
            //     hasFeedback
            //   >
            //     <CustomInput label="Email" size="small" />
            //   </Form.Item>

            //   <Form.Item
            //     className=" mb-4"
            //     name="password"
            //     rules={[
            //       {
            //         required: true,
            //         message: "Please enter your password!",
            //       },
            //     ]}
            //     hasFeedback
            //   >
            //     <CustomInput size="small" label="Password" />
            //   </Form.Item>

            //   <div className="flex justify-between mb-4 items-center">
            //     <Form.Item
            //       name="remember"
            //       valuePropName="unchecked"
            //       className="border border-[#2BBDF2]"
            //       noStyle
            //     >
            //       <Checkbox className="text-xs">Remember me</Checkbox>
            //     </Form.Item>
            //     <a
            //       href="#"
            //       className="font-lato text-[#2BBDF2] text-xs hover:underline"
            //     >
            //       Forgot Password?
            //     </a>
            //   </div>

            //   <Form.Item>
            //     <Button
            //       type="primary"
            //       htmlType="submit"
            //       className="w-full h-10 -mb-4 rounded-lg bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] border-none"
            //     >
            //       Login
            //     </Button>
            //   </Form.Item>
            //   {/* Divider for Social Login */}
            //   <div className="text-center text-gray-500 flex flex-col-3 text-xs p-1 mb-3 ">
            //     <hr
            //       className="m-auto"
            //       style={{ borderTop: "1px solid #d9d9d9", width: "80px" }}
            //     />
            //     or login with
            //     <hr
            //       className="m-auto"
            //       style={{ borderTop: "1px solid #d9d9d9", width: "80px" }}
            //     />
            //   </div>

            //   {/* Social Login Buttons */}
            //   <div className="flex justify-center gap-4 mb-4">
            //     <Button
            //       shape="round"
            //       icon={
            //         <img src={image.Google} alt="Google" className="w-6 h-6" />
            //       }
            //       className="w-full text-xs font-lato h-14 h-sm:h-12"
            //     >
            //       Google
            //     </Button>
            //     <Button
            //       shape="round"
            //       icon={<AppleFilled style={{ fontSize: "20px" }} />}
            //       className="w-full text-xs font-lato h-14 h-sm:h-12"
            //     >
            //       Apple
            //     </Button>
            //   </div>
            // </form>
            <form
              name="register"
              initialValues={{ remember: true }}
              onFinish={(values) => {
                console.log("Form Submitted:", values);
              }}
              onFinishFailed={(errorInfo) => {
                console.log("Failed:", errorInfo);
              }}
            >
              {!showDetailsForm ? (
                <>
                  <Radio.Group
                    onChange={handleSelection}
                    value={selectedType}
                    className="w-full"
                  >
                    <Form.Item className="mb-4">
                      <Radio.Button
                        value="Landlord"
                        name="landlord"
                        className={`h-16 w-full p-5 rounded-lg  text-center font-lato text-sm 
        ${selectedType === "Landlord" ? "border-[#2BBDF2] text-white" : "bg-[#FFFFFF] text-[#59606E]"} 
        hover:text-[#2BBDF2] hover:border-[#2BBDF2] focus:outline-none focus:ring-2 focus:ring-[#2BBDF2]`}
                      >
                        {" "}
                        Landlord
                      </Radio.Button>
                    </Form.Item>

                    <Form.Item className="mb-4">
                      <Radio.Button
                        value="Tenant"
                        name="tenant"
                        className={`h-16 w-full p-5 rounded-lg  text-center font-lato text-sm 
        ${selectedType === "Tenant" ? "bg-[#2BBDF2] text-white" : "bg-[#FFFFFF] text-[#59606E]"} 
        hover:text-[#2BBDF2] hover:border-[#2BBDF2] focus:outline-none focus:ring-2 focus:ring-[#2BBDF2]`}
                      >
                        Tenant
                      </Radio.Button>
                    </Form.Item>

                    <Form.Item>
                      <Radio.Button
                        value="Agent"
                        name="agent"
                        className={`h-16 w-full p-5 rounded-lg  text-center font-lato text-sm 
        ${selectedType === "Agent" ? "bg-[#2BBDF2] text-white" : "bg-[#FFFFFF] text-[#59606E]"} 
        hover:text-[#2BBDF2] hover:border-[#2BBDF2] focus:outline-none focus:ring-2 focus:ring-[#2BBDF2]`}
                      >
                        Agent
                      </Radio.Button>
                    </Form.Item>
                  </Radio.Group>

                  {radioError && (
                    <div className="text-red mb-1">Please select one!</div>
                  )}

                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="button"
                      onClick={handleContinue}
                      className="w-full h-12 rounded-lg bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] border-none"
                    >
                      Continue
                    </Button>
                  </Form.Item>
                </>
              ) : (
                <>
                  <Form.Item
                    name="firstname"
                    className="mb-auto "
                    rules={[
                      {
                        required: true,
                        message: "Please enter your first name!",
                      },
                    ]}
                  >
                    <CustomInput
                      label="First Name"
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <Form.Item
                    name="lastname"
                    className="mb-auto  "
                    rules={[
                      {
                        required: true,
                        message: "Please enter your last name!",
                      },
                    ]}
                  >
                    <CustomInput
                      label="Last Name"
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    className=" mb-auto "
                    rules={[
                      {
                        required: true,
                        message: "Please enter your email address!",
                      },
                      {
                        type: "email",
                        message: "Please enter a valid email address!",
                      },
                    ]}
                  >
                    <CustomInput
                      label="Email Address"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <Form.Item
                    name="mobile"
                    className="mb-auto  "
                    rules={[
                      {
                        required: true,
                        message: "Please enter your mobile number!",
                      },
                    ]}
                  >
                    <CustomInput
                      label="Mobile Number"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <Form.Item
                    name="password"
                    className="mb-auto "
                    rules={[
                      {
                        required: true,
                        message: "Please create a password!",
                      },
                    ]}
                  >
                    <CustomInput
                      label="Create Password"
                      type="password"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>
                  <Form.Item
                    name="password"
                    className="mb-auto  "
                    rules={[
                      {
                        required: true,
                        message: "Confirm your password!",
                      },
                    ]}
                  >
                    <CustomInput
                      label="Confirm Password"
                      type="password"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <div className="flex items-center">
                    <Checkbox color="primary" />
                    <span className="text-xs font-lato mt-4 ml-2 text-gray-600">
                      By creating an account, you are accepting{" "}
                      <a href="#" className="text-[#2BBDF2] text-xs font-lato">
                        terms & conditions
                      </a>
                    </span>
                  </div>

                  <Button
                    type="primary"
                    htmlType="submit"
                    className="w-full h-10 mt-1 font-lato rounded-lg bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] border-none"
                  >
                    Register
                  </Button>
                </>
              )}
            </form>
          )}
        </div>
        <div className="fixed right-7 bottom-1 font-lato text-[#92989F] lg:right-2 text-base">
          V2.0.0|2024 ©Preferental Technologies (Pty) Ltd.
        </div>
      </div>
    </div>
  );
};

export default Login;
