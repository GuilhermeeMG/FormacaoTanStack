import {
  Container,
  Heading,
  Text,
  VStack,
  Spinner,
  Center,
  Icon,
  HStack,
  Box,
  Button,
} from "@chakra-ui/react";
import { useSearchParams } from "react-router-dom";
import { FiBriefcase } from "react-icons/fi";
import { useProjectsPaginated } from "../services/projectsService";

const PAGE_SIZE = 4;

export function ProjectsPaginatedPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get("page") || "1");
  const requestedPage =
    Number.isFinite(pageParam) && pageParam > 0 ? Math.floor(pageParam) : 1;

  const setPage = (page: number) => {
    const params = new URLSearchParams(searchParams);
    if (page <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }
    setSearchParams(params);
  };

  const {
    data,
    isLoading: loading,
    error,
    isPlaceholderData,
  } = useProjectsPaginated(requestedPage, PAGE_SIZE);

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

  const projects = data?.results ?? [];
  const currentPage = data?.page ?? requestedPage;
  const totalPages = Math.max(1, data?.total_pages ?? 1);

  return (
    <Container>
      <VStack gap={2} pb={8}>
        <Heading textStyle="h1" color="primary.600">
          Projects
        </Heading>
        <Text textStyle="regular" color="secondary.500" maxW="2xl" mx="auto">
          Paginated project list
        </Text>
      </VStack>

      {projects.length === 0 ? (
        <Center
          py={16}
          bg="secondary.50"
          rounded="2xl"
          border="1px dashed"
          borderColor="secondary.300"
        >
          <VStack gap={3}>
            <Center bg="white" p={4} rounded="full" shadow="sm">
              <Icon fontSize="2xl" color="secondary.400">
                <FiBriefcase />
              </Icon>
            </Center>
            <Text textStyle="calloutName" color="secondary.600">
              No projects found.
            </Text>
          </VStack>
        </Center>
      ) : (
        <>
          <VStack align="stretch" gap={4} py={10}>
            {projects.map((project) => (
              <Box
                key={project.id}
                p={5}
                bg="white"
                border="1px solid"
                borderColor="gray.100"
                rounded="xl"
                shadow="sm"
              >
                <Heading textStyle="h4" color="gray.800" mb={2}>
                  {project.name}
                </Heading>
                <Text textStyle="regular" color="gray.600">
                  {project.description || "No description provided."}
                </Text>
              </Box>
            ))}
          </VStack>

          <HStack justify="center" gap={4} pb={10}>
            <Button
              variant="outline"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage <= 1 || isPlaceholderData}
            >
              Previous
            </Button>
            <Text color="secondary.600" textStyle="calloutName">
              Page {currentPage} of {totalPages}
            </Text>
            <Button
              variant="outline"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage >= totalPages || isPlaceholderData}
            >
              Next
            </Button>
          </HStack>
        </>
      )}
    </Container>
  );
}
