import React from "react";
import Navbar from "./Nav";
import {
  Badge,
  Button,
  Center,
  Flex,
  Box,
  Heading,
  Image,
  Stack,
  VStack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";

function Page1() {
  return (
    <Box bg="gray.50" minH="100vh" p={4}>
      <Navbar />

      <Flex
        direction={["column", "column", "row"]}
        align="center"
        justify="center"
        maxW="1200px"
        mx="auto"
        mt={12}
        gap={8}
        px={[4, 8, 12]} // Padding for different screen sizes
      >
        {/* Left Section */}
        <VStack
          align="start"
          spacing={6}
          w={["80%", "70%", "50%"]} // Adjust the width for different screen sizes
          maxW="600px" // Maximum width to maintain proportions
          textAlign={["center", "left"]} // Center text on smaller screens
          mx={["auto", 0]} // Center the VStack on small screens
        >
          <Heading as="h1" size="xl" color="blue.500">
            Revolutionise your tenant screening
          </Heading>
          <Text fontSize="lg" color="gray.600">
            Accurate, Comprehensive Tenant Screening for Secure Property
            Management at just R249 per screening
          </Text>
          <Stack
            direction={["column", "row"]}
            spacing={4}
            w="100%"
            justifyContent={["center", "flex-start"]}
          >
            <Button colorScheme="blue" size="lg" w={["100%", "auto"]}>
              Start Screening
            </Button>
            <Button
              variant="outline"
              colorScheme="black"
              size="lg"
              w={["100%", "auto"]}
            >
              Download our APP
            </Button>
          </Stack>
        </VStack>

        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          w={["80%", "70%", "50%"]}
          maxW="600px"
          mx={["auto", 0]}
        >
          <Image
            src="../src/assets/images/couple of phone 15 pro.png"
            alt="Preferental App"
            boxSize={["300px", "100%"]}
            objectFit="contain"
          />
        </Box>
      </Flex>
    </Box>
  );
}

export default Page1;

// import React from "react";
// import Navbar from "./Nav";

// import {
//   Badge,
//   Button,
//   Center,
//   Flex,
//   Box,
//   Heading,
//   Image,
//   Stack,
//   VStack,
//   Text,
//   useColorModeValue,
// } from "@chakra-ui/react";

// function Page1() {
//   return (
//     <div>
//       <Box bg="gray.50" minH="100vh" p={4}>
//         <Navbar />

//         <Flex
//           direction={["column", "column", "row"]}
//           align="center"
//           justify="center"
//           maxW="1200px"
//           mx="auto"
//           mt={12}
//           gap={1}
//         >
//           {/* Left Section */}
//           <VStack align="start" spacing={6} margin={"5rem"} w={["60%", "30%"]}>
//             <Heading as="h1" size="xl" color="blue.500">
//               Revolutionise your tenant screening
//             </Heading>
//             <Text fontSize="lg" color="gray.600">
//               Accurate, Comprehensive Tenant Screening for Secure Property
//               Management at just R249 per screening
//             </Text>
//             <Stack direction={["column", "row"]} spacing={4}>
//               <Button colorScheme="blue" size="lg">
//                 Start Screening
//               </Button>
//               <Button variant="outline" colorScheme="black" size="lg">
//                 Download our APP
//               </Button>
//             </Stack>
//           </VStack>

//           {/* Right Section - Mobile Phones Image */}
//           <Box display="flex" justifyContent="center">
//             <Image
//               src="../src/assets/images/couple of phone 15 pro.png"
//               alt="Preferental App"
//               boxSize={["300px", "400px"]}
//               objectFit="contain"
//             />
//           </Box>
//         </Flex>
//       </Box>
//     </div>
//   );
// }

// export default Page1;
