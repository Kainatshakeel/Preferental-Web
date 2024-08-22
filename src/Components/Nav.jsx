// import React, { useRef } from "react";
// import { Layout, Button, Image } from "antd";
// import { Link } from "react-router-dom";
// import { image } from "../assets/image";

// const { Header } = Layout;

// const Navbar = () => {
//   // // defining references for each section
//   // const workRef = useRef(null);
//   // const benefitsRef = useRef(null);
//   // const WorkRef = useRef(null);

//   // // passing ref and scrolling function
//   // onScroll({ workRef, benefitsRef });

//   return (
//     <Header className="bg-transparent sticky top-0 z-50  ">
//       <div className="flex items-center justify-between">
//         <div className="logo">
//           <Image width={280} src={image.Logo} alt="Logo" />
//         </div>
//         <div className="hidden md:flex items-center text-lg font-semibold  justify-end space-x-16">
//           <Link
//             onClick={() =>
//               workRef.current?.scrollIntoView({ behavior: "smooth" })
//             }
//             // to="/work"
//             //className="text-lg"
//           >
//             How it works
//           </Link>
//           <Link
//             onClick={() =>
//               benefitsRef.current?.scrollIntoView({ behavior: "smooth" })
//             }
//             //to="/benefits"
//             //className=" text-lg"
//           >
//             Benefits
//           </Link>
//           <Link
//           //to="/faqs"
//           // className=" text-lg"
//           >
//             FAQs
//           </Link>
//           <Link
//             to="/login"
//             //className="text-lg"
//           >
//             Login
//           </Link>
//           <Button
//             className="bg-gradient-to-r text-lg from-[#2BBDF2] to-[#1988FE] text-white px-4 py-6 rounded-md"
//             type="primary"
//           >
//             Start Screening
//           </Button>
//         </div>
//       </div>
//     </Header>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { Layout, Button, Image, Drawer } from "antd";
import { Link } from "react-router-dom";
import { MenuOutlined } from "@ant-design/icons";
import { image } from "../assets/image";

const { Header } = Layout;

const Navbar = () => {
  const [visible, setVisible] = useState(false);

  const showDrawer = () => {
    setVisible(true);
  };

  const onClose = () => {
    setVisible(false);
  };

  return (
    <Header className="bg-transparent sticky top-0 z-50">
      <div className="flex items-center justify-between">
        <div className="logo">
          <Image width={150} src={image.Logo} alt="Logo" />
        </div>
        <div className="md:hidden">
          <MenuOutlined className="text-2xl" onClick={showDrawer} />
        </div>
        <div className="hidden md:flex items-center text-lg font-semibold justify-end space-x-8">
          <Link
            onClick={() =>
              workRef.current?.scrollIntoView({ behavior: "smooth" })
            }
          >
            How it works
          </Link>
          <Link
            onClick={() =>
              benefitsRef.current?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Benefits
          </Link>
          <Link>FAQs</Link>
          <Link to="/login">Login</Link>
          <Button
            className="bg-gradient-to-r text-lg from-[#2BBDF2] to-[#1988FE] text-white px-4 py-2 rounded-md"
            type="primary"
          >
            Start Screening
          </Button>
        </div>
      </div>
      <Drawer
        title="Menu"
        placement="right"
        onClose={onClose}
        visible={visible}
      >
        <Link
          onClick={() => {
            workRef.current?.scrollIntoView({ behavior: "smooth" });
            onClose();
          }}
          className="block py-2"
        >
          How it works
        </Link>
        <Link
          onClick={() => {
            benefitsRef.current?.scrollIntoView({ behavior: "smooth" });
            onClose();
          }}
          className="block py-2"
        >
          Benefits
        </Link>
        <Link onClick={onClose} className="block py-2">
          FAQs
        </Link>
        <Link to="/login" onClick={onClose} className="block py-2">
          Login
        </Link>
        <Button
          className="bg-gradient-to-r text-lg from-[#2BBDF2] to-[#1988FE] text-white px-4 py-2 mt-4 w-full rounded-md"
          type="primary"
          onClick={onClose}
        >
          Start Screening
        </Button>
      </Drawer>
    </Header>
  );
};

export default Navbar;
