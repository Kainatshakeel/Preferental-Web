import React, { useState } from "react";
import { Button, Checkbox, Form, Input } from "antd";
import { GoogleOutlined, AppleOutlined } from "@ant-design/icons";
import { image } from "../../assets/image";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex h-screen">
      {/* Left side with gradient and logo */}
      <div className="flex-1 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
        <div className="text-white text-4xl font-bold">
          <div>
            <img
              src={image.LogoWhite}
              alt="Preferental"
              className="w-[260px] sm:w-[150px] pl-10 h-[80px] lg:w-[260px]"
            />
          </div>
        </div>
      </div>

      {/* Right side with login form */}
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="w-96 bg-white p-8 rounded-lg shadow-lg">
          {/* Toggle switch */}
          <div className="bg-gray-100 p-1 rounded-full mb-6 flex justify-between">
            <button
              className={`w-1/2 text-center py-2 rounded-full transition-colors duration-300 ${
                isLogin ? "bg-white text-blue-500" : "text-gray-500"
              }`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`w-1/2 text-center py-2 rounded-full transition-colors duration-300 ${
                !isLogin ? "bg-white text-blue-500" : "text-gray-500"
              }`}
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>

          {/* Conditional rendering based on isLogin state */}
          {isLogin ? (
            <Form name="login" initialValues={{ remember: true }}>
              <Form.Item
                name="email"
                rules={[
                  { required: true, message: "Please input your Email!" },
                ]}
              >
                <Input placeholder="Email Address" />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[
                  { required: true, message: "Please input your Password!" },
                ]}
              >
                <Input.Password placeholder="Password" />
              </Form.Item>

              <div className="flex justify-between items-center mb-4">
                <Form.Item name="remember" valuePropName="checked" noStyle>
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
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 border-none"
                >
                  Login
                </Button>
              </Form.Item>

              <div className="text-center text-gray-500 my-4">
                Or login with
              </div>

              <div className="flex justify-center gap-4 mb-4">
                <Button
                  shape="round"
                  icon={<GoogleOutlined />}
                  className="w-full h-14"
                >
                  Google
                </Button>
                <Button
                  shape="round"
                  icon={<AppleOutlined />}
                  className="w-full h-14"
                >
                  Apple
                </Button>
              </div>
            </Form>
          ) : (
            <Form name="register" initialValues={{ remember: true }}></Form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
