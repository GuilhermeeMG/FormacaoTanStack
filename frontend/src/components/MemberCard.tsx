import {
  Card,
  Box,
  Image,
  Center,
  VStack,
  Heading,
  Text,
  HStack,
  Icon,
  Badge,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import { useQueryClient } from "@tanstack/react-query";
import type { Member } from "../types/memberTypes";
import { fetchMemberDebt } from "../api/membersApi";
import { fetchMemberProjects } from "../api/projectsApi";
import { SHORT_GC_TIME, SHORT_STALE_TIME } from "../utils/constants";

interface MemberCardProps {
  member: Member;
}

export function MemberCard({ member }: MemberCardProps) {
  const queryClient = useQueryClient();

  const prefetchMemberPage = () => {
    void queryClient.prefetchQuery({
      queryKey: ["member", member.id, "projects"],
      queryFn: () => fetchMemberProjects(member.id),
      staleTime: SHORT_STALE_TIME,
      gcTime: SHORT_GC_TIME,
    });
    void queryClient.prefetchQuery({
      queryKey: ["member", member.id, "debt"],
      queryFn: () => fetchMemberDebt(member.id),
      staleTime: SHORT_STALE_TIME,
      gcTime: SHORT_GC_TIME,
    });
  };

  return (
    <Link
      to={`/member/${member.id}`}
      onMouseEnter={prefetchMemberPage}
      onFocus={prefetchMemberPage}
    >
      <Card.Root
        bg="white"
        rounded="2xl"
        overflow="hidden"
        transition="all 0.3s ease"
        _hover={{ transform: "scale(1.01)", boxShadow: "sm" }}
        border="2px solid"
        borderColor="primary.100"
      >
        <Box position="relative" h={48} overflow="hidden" bg="primary.50">
          {member.image ? (
            <Image
              src={member.image}
              alt={member.name}
              w="full"
              h="full"
              objectFit="cover"
            />
          ) : (
            <Center w="full" h="full">
              <Icon fontSize="4xl" color="primary.300">
                <FiUser />
              </Icon>
            </Center>
          )}
        </Box>

        <Card.Body p={6}>
          <VStack align="start" gap={3}>
            <HStack w="full" justify="space-between" align="start">
              <Heading
                size="md"
                fontWeight="bold"
                color="gray.800"
                lineClamp={1}
              >
                {member.name}
              </Heading>
              <Badge
                color="primary.500"
                variant="outline"
                rounded="full"
                px={2}
                py={0.5}
                flexShrink={0}
                whiteSpace="nowrap"
              >
                {member.department.name}
              </Badge>
            </HStack>

            <Text fontSize="sm" color="gray.600" lineClamp={3} minH="60px">
              {member.description || "No description provided."}
            </Text>
          </VStack>
        </Card.Body>
      </Card.Root>
    </Link>
  );
}
