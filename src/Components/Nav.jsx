import React from "react";
import { Box, Flex, Text, Button, Stack, Link, Image } from "@chakra-ui/react";

function Navbar() {
  return (
    <Box p={4}>
      <Flex h={16} alignItems="center" justifyContent="space-between">
        <Image
          w={52}
          src="src/assets/images/Preferental - Horizontal_Slogan 1.png"
          alt="Logo"
          mr={3}
        />

        {/* Links */}
        <Flex alignItems="center">
          <Stack direction="row" spacing={20} align="center">
            <Link href="/work" fontSize="md">
              How it works
            </Link>
            <Link href="benefits" fontSize="md">
              Benefits
            </Link>
            <Link href="#" fontSize="md">
              FAQs
            </Link>
            <Link href="#" fontSize="md">
              Login
            </Link>
          </Stack>

          {/* Buttons */}
          <Stack direction="row" spacing={4} ml={8} mr={4}>
            <Button colorScheme="blue" variant="solid">
              Start Screening
            </Button>
          </Stack>
        </Flex>
      </Flex>
    </Box>
  );
}

export default Navbar;
