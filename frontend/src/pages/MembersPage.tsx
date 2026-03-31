import { Container, Grid, Heading, Text, VStack, Spinner, Center, Icon, Input, HStack, Box } from "@chakra-ui/react";
import { useSearchParams } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import { MemberCard } from "../components/MemberCard";
import { useMembers } from "../services/membersService";

export function MembersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const searchQuery = searchParams.get("search") || "";
  const selectedDepartment = searchParams.get("department") || "";

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const params = new URLSearchParams(searchParams);
    if (e.target.value) params.set("search", e.target.value);
    else params.delete("search");
    setSearchParams(params);
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams);
    if (e.target.value) params.set("department", e.target.value);
    else params.delete("department");
    setSearchParams(params);
  };

  const { data: members = [], isLoading: loading, error } = useMembers(searchParams);

  if (loading) {
    return (
      <Center minH="calc(100vh - 100px)">
        <Spinner size="xl" color="primary.500" />
      </Center>
    );
  }

  if (error) {
    return (
      <Center minH="calc(100vh - 100px)">
        <Text color="red.500" textStyle="calloutName">
          Error: {error.message}
        </Text>
      </Center>
    );
  }

  return (
    <Container>
      <VStack gap={2} pb={8}>
        <Heading 
          textStyle="h1"
          color="primary.600"
        >
          Members
        </Heading>
        <Text textStyle="regular" color="secondary.500" maxW="2xl" mx="auto">
          Equipa da jeK
        </Text>
      </VStack>

      <HStack w="full" maxW="2xl" mx="auto" mb={10} gap={4} flexDir={{ base: "column", sm: "row" }}>
        <Input 
          placeholder="Search members..." 
          value={searchQuery}
          onChange={handleSearchChange}
          bg="primary.50"
          color="black"
          flex={1}
          border="1px solid"
          borderColor="gray.200"
        />
        <Box
          border="1px solid"
          borderColor="gray.200"
          rounded="md"
          bg="primary.50"
          color="black"
          overflow="hidden"
          p={2}
        >
          <select
            value={selectedDepartment}
            onChange={handleDepartmentChange}
            style={{ width: "100%", height: "100%", padding: "0 12px", outline: "none", background: "transparent", cursor: "pointer" }}
          >
            <option value="">All Departments</option>
            <option value="Tech">Tech</option>
            <option value="Interno">Interno</option>
            <option value="Inovação">Inovação</option>
            <option value="Comercial">Comercial</option>
          </select>
        </Box>
      </HStack>

      {members.length === 0 ? (
        <Center py={16} bg="secondary.50" rounded="2xl" border="1px dashed" borderColor="secondary.300">
          <VStack gap={3}>
            <Center bg="white" p={4} rounded="full" shadow="sm">
              <Icon fontSize="2xl" color="secondary.400"><FiUser /></Icon>
            </Center>
            <Text textStyle="calloutName" color="secondary.600">No members found.</Text>
          </VStack>
        </Center>
      ) : (
        <Grid py={10} templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)", xl: "repeat(4, 1fr)" }} gap={8}>
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </Grid>
      )}
    </Container>
  );
}
