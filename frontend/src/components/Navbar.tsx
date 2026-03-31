import { HStack, Box, Text, Flex, Image } from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/jek.png";

export function Navbar() {
  const location = useLocation();

  const getLinkStyle = (path: string) => {
    const isActive = location.pathname === path;
    return {
      fontWeight: isActive ? "bold" : "medium",
      color: isActive
        ? "var(--chakra-colors-primary-500)"
        : "var(--chakra-colors-secondary-500)",
      padding: "8px 16px",
      borderRadius: "var(--chakra-radii-md)",
      backgroundColor: isActive
        ? "var(--chakra-colors-primary-50)"
        : "transparent",
      transition: "all 0.2s",
    };
  };

  return (
    <Box
      w="full"
      bg="primary.100"
      shadow="xs"
      rounded="2xl"
      mb={8}
      px={6}
      py={4}
    >
      <Flex justify="space-between" align="center">
        <Image src={logo} alt="jeK" />
        <HStack gap={{ base: 2, md: 4 }}>
          <Link to="/" style={getLinkStyle("/")}>
            <Text textStyle="calloutName">Members</Text>
          </Link>
          <Link
            to="/projects/paginated"
            style={getLinkStyle("/projects/paginated")}
          >
            <Text textStyle="calloutName">Projects Paginated</Text>
          </Link>
          <Link to="/projects/infinite" style={getLinkStyle("/projects/infinite")}>
            <Text textStyle="calloutName">Projects Infinite</Text>
          </Link>
          <Link to="/member/create" style={getLinkStyle("/member/create")}>
            <Text textStyle="calloutName">Add Member</Text>
          </Link>
          <Link to="/profile" style={getLinkStyle("/profile")}>
            <Text textStyle="calloutName">Profile</Text>
          </Link>
        </HStack>
      </Flex>
    </Box>
  );
}
