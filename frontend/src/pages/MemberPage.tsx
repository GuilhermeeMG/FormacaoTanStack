import { useParams } from "react-router-dom";
import { Container, VStack, Text } from "@chakra-ui/react";
import { MemberDetailsSection } from "../components/MemberDetailsSection";
import { MemberDebtSection } from "../components/MemberDebtSection";
import { MemberProjectsSection } from "../components/MemberProjectsSection";

export function MemberPage() {
  const { id } = useParams<{ id: string }>();
  
  if (!id) return <Text>Invalid Member ID</Text>;
  const numericId = parseInt(id, 10);

  return (
    <Container maxW="4xl" py={8}>
      <VStack gap={8} align="stretch">
        <MemberDetailsSection id={numericId} />
        <MemberDebtSection id={numericId} />
        <MemberProjectsSection id={numericId} />
      </VStack>
    </Container>
  );
}
