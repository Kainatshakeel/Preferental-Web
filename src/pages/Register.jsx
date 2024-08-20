import React, { useState } from "react";
import { Button, Checkbox, Form, Input } from "antd";
import { GoogleOutlined, AppleOutlined } from "@ant-design/icons";
import TextField from "@mui/material/TextField";

import { image } from "../assets/image";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex h-screen">
      {/* Left side  */}
      <div className="flex-1 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
        <div className="text-white text-4xl font-bold">
          <div>
            <img
              src={image.LogoWhite}
              alt="Preferental"
              className="w-[260px] sm:w-[150px] pl-10 h-[120px] lg:w-[400px]"
            />
          </div>
        </div>
      </div>
      {/* right side */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-b  from-[#E2E8F0] to-[#FFFFFF]">
        <div className="w-96 bg-white p-8 rounded-lg shadow-lg">
          {/* Toggle switch */}
          <div className="bg-gray-100 p-1 rounded-full mb-6 flex justify-between">
            <button
              className={`w-1/2 text-center py-2 rounded-full  transition-colors duration-300 ${
                isLogin
                  ? "bg-white border border-blue-400 text-blue-500"
                  : "text-gray-500"
              }`}
              // onClick={() => setIsLogin(true)}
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
            <form name="login" initialValues={{ remember: true }}></form>
          ) : (
            <form name="register" initialValues={{ remember: true }}>
              <TextField
                required
                id="outlined-required"
                label="First Name"
                fullWidth
                margin="normal"
                placeholder="Enter your name"
              />
              <TextField
                label="Last Name"
                variant="outlined"
                fullWidth
                margin="normal"
                className="text-lg"
              />
              <TextField
                label="Email Address"
                variant="outlined"
                fullWidth
                margin="normal"
                className="bg-white"
              />
              <TextField
                label="Mobile Number"
                variant="outlined"
                fullWidth
                margin="normal"
                className="bg-white"
              />
              <TextField
                label="Create Password"
                type="password"
                variant="outlined"
                fullWidth
                margin="normal"
                className="bg-white"
              />
              <TextField
                label="Confirm Password"
                type="password"
                variant="outlined"
                fullWidth
                margin="normal"
                className="bg-white"
              />

              {/* Terms and Conditions */}
              <div className="flex items-center my-4">
                <Checkbox color="primary" />
                <span className="text-sm text-gray-600">
                  By creating an account, you are accepting{" "}
                  <a href="#" className="text-blue-500">
                    terms & conditions
                  </a>
                </span>
              </div>

              {/* Register Button */}
              <Button
                variant="contained"
                fullWidth
                className="bg-gradient-to-r from-blue-400 to-blue-600 text-white py-2 rounded-lg"
              >
                Register
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
// import React from "react";
// import TextField from "@mui/material/TextField";
// import Checkbox from "@mui/material/Checkbox";
// import Button from "@mui/material/Button";

// const RegisterForm = () => {
//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
//         {/* Tabs */}
//         <div className="flex justify-between items-center bg-gray-100 rounded-full p-1 mb-6">
//           <button className="w-1/2 py-2 rounded-full text-center focus:outline-none">
//             Login
//           </button>
//           <button className="w-1/2 py-2 rounded-full bg-blue-100 text-blue-600 focus:outline-none">
//             Register
//           </button>
//         </div>

//         {/* Form Fields */}

//       </div>
//     </div>
//   );
// };

// export default RegisterForm;
