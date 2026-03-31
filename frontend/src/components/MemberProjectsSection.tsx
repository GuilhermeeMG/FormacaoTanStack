import {
  Box,
  HStack,
  VStack,
  Center,
  Spinner,
  Text,
  Icon,
  Heading,
} from "@chakra-ui/react";
import { FiBriefcase } from "react-icons/fi";
import { useMemberProjects } from "../services/projectsService";

export function MemberProjectsSection({ id }: { id: number }) {
  const { data: projects, isLoading, error } = useMemberProjects(id);

  if (isLoading)
    return (
      <Center p={10}>
        <Spinner color="primary.500" />
      </Center>
    );
  if (error || !projects)
    return <Text color="red.500">Error loading projects</Text>;

  return (
    <Box bg="white" shadow="sm" rounded="2xl" p={6} w="full">
      <HStack mb={4} color="primary.600">
        <Icon fontSize="xl">
          <FiBriefcase />
        </Icon>
        <Heading textStyle="h3">Projects ({projects.length})</Heading>
      </HStack>
      {projects.length === 0 ? (
        <Text color="gray.500">No active projects.</Text>
      ) : (
        <VStack align="stretch" gap={4}>
          {projects.map((project) => (
            <Box
              key={project.id}
              p={4}
              border="1px solid"
              borderColor="gray.100"
              rounded="lg"
            >
              <Heading textStyle="h5" color="gray.800" mb={2}>
                {project.name}
              </Heading>
              <Text textStyle="textBlock" color="gray.600">
                {project.description}
              </Text>
            </Box>
          ))}
        </VStack>
      )}
    </Box>
  );
}
