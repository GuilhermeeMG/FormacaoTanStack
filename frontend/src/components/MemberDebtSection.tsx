import { Box, HStack, Center, Spinner, Text, Icon, Heading } from "@chakra-ui/react";
import { FiDollarSign } from "react-icons/fi";
import { useMemberDebt } from "../services/membersService";

export function MemberDebtSection({ id }: { id: number }) {
  const { data: debtData, isLoading, error } = useMemberDebt(id);

  if (isLoading) return <Center p={10}><Spinner color="red.400" /></Center>;
  if (error || !debtData) return <Text color="red.500">Error loading debt</Text>;

  const debtValue = parseFloat(debtData.debt);

  return (
    <Box bg="white" shadow="sm" rounded="2xl" p={6} w="full">
      <HStack justify="space-between" align="center">
        <HStack color="red.500">
          <Icon fontSize="xl"><FiDollarSign /></Icon>
          <Heading textStyle="h3">Total Debt</Heading>
        </HStack>
        <Text textStyle="h2" color={debtValue > 0 ? "red.500" : "green.500"}>
          ${debtValue.toFixed(2)}
        </Text>
      </HStack>
    </Box>
  );
}
