import React, { useState } from "react";
import { Button, Checkbox, Form, Radio } from "antd";
import { GoogleOutlined, AppleFilled } from "@ant-design/icons";
import TextField from "@mui/material/TextField";
import { image } from "../../assets/image";
import { styled } from "@mui/material/styles";

const CustomTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
  },
});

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

  // Reset form to the initial step when "Register" button is clicked
  // const handleRegisterClick = () => {
  //   setIsLogin(false);
  //   setShowDetailsForm(false); // Go back to radio button step
  //   setSelectedType(null); // Clear any selected type
  // };

  return (
    <div className="flex flex-col lg:flex-row max-h-auto min-h-screen">
      <div className="flex-1 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center sm:h-screen h-full lg:h-auto">
        <div>
          <img
            src={image.LogoWhite}
            alt="Preferental"
            className="w-52 md:w-[400px] lg:h-[100px] h-24 lg:w-[250px]"
          />
        </div>
      </div>

      <div className="flex-1 flex justify-center lg:items-center   sm:items-start bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF]  pt-6 p-0 m-0">
        <div className="w-[23vw] h-lg:w-[22vw] h-md:w-[33vw] h-sm:w-[70vh] bg-white p-10 rounded-lg shadow-lg">
          <div className="bg-[#E2E8F0] p-1 rounded-full mb-4 h-14 flex justify-between">
            <button
              className={`w-1/2 text-center py-2 rounded-full transition-colors duration-300 ${
                isLogin
                  ? "bg-white border border-blue-400 text-blue-500"
                  : "text-gray-500"
              }`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`w-1/2 text-center py-2 outline-2 rounded-full transition-colors duration-300 ${
                !isLogin
                  ? "bg-white border border-blue-400 text-blue-500"
                  : "text-gray-500"
              }`}
              onClick={() => setIsLogin(false)} // Reset the form on Register click
            >
              Register
            </button>
          </div>

          {isLogin ? (
            <Form
              form={form}
              name="login"
              initialValues={{ remember: true }}
              onFinish={(values) => {
                console.log("Form Submitted:", values);
                form.resetFields();
              }}
              onFinishFailed={(errorInfo) => {
                console.log("Failed:", errorInfo);
              }}
            >
              <Form.Item
                name="email"
                rules={[
                  {
                    required: true,
                    message: "Please enter your email!",
                  },
                ]}
                hasFeedback
              >
                <CustomTextField
                  size="small"
                  label="Email"
                  margin="normal"
                  className="w-full"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[
                  {
                    required: true,
                    message: "Please enter your password!",
                  },
                ]}
                hasFeedback
              >
                <CustomTextField
                  size="small"
                  label="Password"
                  type="password"
                  className="w-full"
                />
              </Form.Item>

              <div className="flex justify-between items-center mb-4">
                <Form.Item
                  name="remember"
                  valuePropName="unchecked"
                  className="border border-blue-400"
                  noStyle
                >
                  <Checkbox>Remember me</Checkbox>
                </Form.Item>
                <a href="#" className="text-blue-500 hover:underline">
                  Forgot Password?
                </a>
              </div>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="w-full h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 border-none"
                >
                  Login
                </Button>
              </Form.Item>
              {/* Divider for Social Login */}
              <div className="text-center text-gray-500 flex flex-col-3 my-4">
                <hr
                  className="m-auto"
                  style={{ borderTop: "1px solid #d9d9d9", width: "96px" }}
                />
                or login with
                <hr
                  className="m-auto"
                  style={{ borderTop: "1px solid #d9d9d9", width: "96px" }}
                />
              </div>

              {/* Social Login Buttons */}
              <div className="flex justify-center gap-4 mb-4">
                <Button
                  shape="round"
                  icon={
                    <img src={image.Google} alt="Google" className="w-6 h-6" />
                  }
                  className="w-full h-14"
                >
                  Google
                </Button>
                <Button
                  shape="round"
                  icon={<AppleFilled style={{ fontSize: "20px" }} />}
                  className="w-full h-14"
                >
                  Apple
                </Button>
              </div>
            </Form>
          ) : (
            <Form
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
                        className={`h-16 w-full p-4 rounded-lg text-center ${
                          selectedType === "Landlord"
                            ? "bg-blue-500 text-white"
                            : "bg-gray-100"
                        }`}
                      >
                        Landlord
                      </Radio.Button>
                    </Form.Item>

                    <Form.Item className="mb-4">
                      <Radio.Button
                        value="Tenant"
                        name="tenant"
                        className={`h-16 w-full p-4 rounded-lg text-center ${
                          selectedType === "Tenant"
                            ? "bg-blue-500 text-white"
                            : "bg-gray-100"
                        }`}
                      >
                        Tenant
                      </Radio.Button>
                    </Form.Item>

                    <Form.Item>
                      <Radio.Button
                        value="Agent"
                        name="agent"
                        className={`h-16 w-full p-4 rounded-lg text-center ${
                          selectedType === "Agent"
                            ? "bg-blue-500 text-white"
                            : "bg-gray-100"
                        }`}
                      >
                        Agent
                      </Radio.Button>
                    </Form.Item>
                  </Radio.Group>

                  {radioError && (
                    <div className="text-red-500 mb-4">Please select one!</div>
                  )}

                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="button"
                      onClick={handleContinue}
                      className="w-full h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 border-none"
                    >
                      Continue
                    </Button>
                  </Form.Item>
                </>
              ) : (
                <>
                  <Form.Item
                    name="firstname"
                    className=" p-2"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your first name!",
                      },
                    ]}
                  >
                    <CustomTextField
                      label="First Name"
                      variant="outlined"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <Form.Item
                    name="lastname"
                    className=" p-2"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your last name!",
                      },
                    ]}
                  >
                    <CustomTextField
                      label="Last Name"
                      variant="outlined"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    className=" p-2"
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
                    <CustomTextField
                      label="Email Address"
                      variant="outlined"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <Form.Item
                    name="mobile"
                    className=" p-2"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your mobile number!",
                      },
                    ]}
                  >
                    <CustomTextField
                      label="Mobile Number"
                      variant="outlined"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <Form.Item
                    name="password"
                    className=" p-2"
                    rules={[
                      {
                        required: true,
                        message: "Please create a password!",
                      },
                    ]}
                  >
                    <CustomTextField
                      label="Create Password"
                      type="password"
                      variant="outlined"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>
                  <Form.Item
                    name="password"
                    className=" p-2"
                    rules={[
                      {
                        required: true,
                        message: "Confirm your password!",
                      },
                    ]}
                  >
                    <CustomTextField
                      label="Confirm Password"
                      type="password"
                      variant="outlined"
                      fullWidth
                      size="small"
                      margin="dense"
                    />
                  </Form.Item>

                  <div className="flex items-center m-2">
                    <span className="text-sm  text-gray-600">
                      <Checkbox color="primary" />
                      By creating an account, you are accepting{" "}
                      <a href="#" className="text-blue-500">
                        terms & conditions
                      </a>
                    </span>
                  </div>

                  <Button
                    type="primary"
                    htmlType="submit"
                    className="w-full h-10 mt-1 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 border-none"
                  >
                    Register
                  </Button>
                </>
              )}
            </Form>
          )}
        </div>
      </div>

      <div className="fixed right-7 bottom-1 lg:right-2 text-gray-500 text-sm">
        V2.0.0|2024 ©Preferental Technologies (Pty) Ltd.
      </div>
    </div>
  );
};

export default Login;
