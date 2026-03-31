import { Container, Heading, Text, VStack, Center, HStack } from "@chakra-ui/react";
import { ColorModeButton, useColorMode } from "../components/ui/color-mode";

export function ProfilePage() {
  const { colorMode } = useColorMode();

  return (
    <Container>
      <VStack gap={4} py={12}>
        <Center bg="white" _dark={{ bg: "gray.800" }} p={10} rounded="2xl" shadow="sm" w="full" maxW="2xl" textAlign="center" flexDir="column">
          <Heading textStyle="h2" color="primary.600" mb={4}>
            My Profile
          </Heading>
          <Text textStyle="regular" color="secondary.500" mb={8}>
            This is your profile page. Details will be shown here.
          </Text>

          <HStack p={4} border="1px solid" borderColor="gray.200" _dark={{ borderColor: "gray.700" }} rounded="xl" w="full" justify="space-between">
            <VStack align="start" gap={0}>
              <Text fontWeight="bold">Appearance</Text>
              <Text fontSize="sm" color="gray.500">
                Current theme: {colorMode === "light" ? "Light" : "Dark"} Mode
              </Text>
            </VStack>
            <ColorModeButton variant="outline" size="md" />
          </HStack>
          
        </Center>
      </VStack>
    </Container>
  );
}
