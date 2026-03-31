import { useEffect, useMemo, useRef } from "react";
import {
  Container,
  Heading,
  Text,
  VStack,
  Spinner,
  Center,
  Icon,
  Box,
} from "@chakra-ui/react";
import { FiBriefcase } from "react-icons/fi";
import { useInfiniteProjects } from "../services/projectsService";

const PAGE_SIZE = 6;

export function ProjectsInfinitePage() {
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const {
    data,
    isLoading: loading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteProjects(PAGE_SIZE);

  const projects = useMemo(
    () => data?.pages.flatMap((page) => page.results) ?? [],
    [data],
  );

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];
        if (firstEntry?.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: "280px 0px", // Start loading when this is 280px from the viewport
        threshold: 0,
      },
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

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
        <Heading textStyle="h1" color="primary.600">
          Projects Infinite
        </Heading>
        <Text textStyle="regular" color="secondary.500" maxW="2xl" mx="auto">
          Infinite scroll project list with React Query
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

          <Center pb={10} minH="72px">
            {isFetchingNextPage ? (
              <VStack gap={2}>
                <Spinner size="md" color="primary.500" />
                <Text textStyle="small" color="secondary.500">
                  Loading more projects...
                </Text>
              </VStack>
            ) : hasNextPage ? (
              <Text textStyle="small" color="secondary.500">
                Scroll to load more
              </Text>
            ) : (
              <Text textStyle="small" color="secondary.500">
                You reached the end
              </Text>
            )}
          </Center>

          <Box ref={loadMoreRef} bg="red" h="5px" w="full" />
        </>
      )}
    </Container>
  );
}
