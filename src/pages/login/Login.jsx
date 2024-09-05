import React, { useState } from "react";
import { Button, Checkbox, Form, Input } from "antd";
import { GoogleOutlined, AppleFilled } from "@ant-design/icons";
import TextField from "@mui/material/TextField";
import { image } from "../../assets/image";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex flex-col lg:flex-row h-screen ">
      {/* <div className="flex-1 p-0 m-0 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
        <div className="">
          <img
            src={image.LogoWhite}
            alt="Preferental"
            className="w-52 md:w-[400px]  py-10 lg:h-[250px] h-40 lg:w-[400px]"
          />
        </div>
      </div> */}
      <div className="flex-1 p-0 m-0 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center sm:h-24 lg:h-full ">
        <div className="">
          <img
            src={image.LogoWhite}
            alt="Preferental"
            className="w-52 md:w-[400px]  py-10 lg:h-[250px] h-40 lg:w-[400px]"
          />
        </div>
      </div>

      {/* Right side with centered form, moved to start on small screens */}
      <div className="flex-1 flex justify-center lg:items-center sm:items-start bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF] pt-6 p-0 m-0">
        <div className="w-full max-w-sm sm:max-w-md bg-white p-8 rounded-lg shadow-lg">
          {/* Toggle switch */}
          <div className="bg-[#E2E8F0] p-1 rounded-full mb-6 flex justify-between">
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
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>

          {isLogin ? (
            <Form
              name="login"
              initialValues={{ remember: true }}
              onFinish={(values) => {
                console.log("Form Submitted:", values);
              }}
              onFinishFailed={(errorInfo) => {
                console.log("Failed:", errorInfo);
              }}
            >
              {/* Email Field */}
              <Form.Item
                name="email"
                rules={[
                  {
                    required: true,
                    message: "Please enter your email!",
                  },
                  {
                    type: "email",
                    message: "Please enter a valid email!",
                  },
                ]}
                hasFeedback
              >
                <TextField
                  size="small"
                  id="outlined"
                  label="Email"
                  className="w-full"
                />
              </Form.Item>

              {/* Password Field */}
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
                <TextField
                  size="small"
                  id="outlined"
                  label="Password"
                  className="w-full"
                  type="password"
                />
              </Form.Item>

              {/* Remember Me and Forgot Password */}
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

              {/* Submit Button */}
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
            <Form name="register" initialValues={{ remember: true }}>
              <Form.Item className="mb-4">
                <Input
                  placeholder="Landlord"
                  className="h-16 rounded-lg text-center border border-gray-300 px-4"
                />
              </Form.Item>

              <Form.Item>
                <Input
                  className="h-16 rounded-lg text-center"
                  placeholder="Tenant"
                />
              </Form.Item>
              <Form.Item>
                <Input
                  className="h-16 rounded-lg text-center"
                  placeholder="Agent"
                />
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="w-full h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 border-none"
                >
                  Continue
                </Button>
              </Form.Item>
            </Form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="absolute right-7 bottom-2 lg:right-2 text-gray-500 text-sm">
        V2.0.0 | © 2024 Preferental Technologies (Pty) Ltd.
      </div>
    </div>
  );
};

export default Login;
