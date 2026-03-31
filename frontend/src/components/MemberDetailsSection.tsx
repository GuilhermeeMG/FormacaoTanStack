import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Box,
  HStack,
  VStack,
  Center,
  Spinner,
  Text,
  Image,
  Icon,
  Heading,
  Badge,
  Button,
  Input,
} from "@chakra-ui/react";
import { FiUser } from "react-icons/fi";
import {
  useDepartments,
  useMemberDetails,
  useUpdateMember,
} from "../services/membersService";

interface EditMemberFormValues {
  name: string;
  description: string;
  department_id: number;
}

export function MemberDetailsSection({ id }: { id: number }) {
  const { data: member, isLoading, error } = useMemberDetails(id);
  const { data: departments = [] } = useDepartments();
  const { mutateAsync: updateMember, isPending: isUpdating } =
    useUpdateMember();
  const [isEditOpen, setIsEditOpen] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EditMemberFormValues>({
    values: {
      name: member?.name ?? "",
      description: member?.description ?? "",
      department_id: member?.department.id ?? 0,
    },
  });

  const onSubmit = async (data: EditMemberFormValues) => {
    try {
      await updateMember({
        id,
        payload: {
          name: data.name,
          description: data.description,
          department_id: Number(data.department_id),
        },
      });
      setIsEditOpen(false);
    } catch (submitError) {
      console.error(submitError);
      alert("Failed to update member.");
    }
  };

  if (isLoading)
    return (
      <Center p={10}>
        <Spinner color="primary.500" />
      </Center>
    );
  if (error || !member)
    return <Text color="red.500">Error loading details</Text>;

  return (
    <>
      <Box bg="white" shadow="sm" rounded="2xl" overflow="hidden" w="full">
        <HStack
          gap={6}
          p={6}
          align="start"
          flexDir={{ base: "column", md: "row" }}
        >
          <Box
            w={{ base: "full", md: "200px" }}
            h="200px"
            rounded="xl"
            overflow="hidden"
            bg="primary.50"
            flexShrink={0}
          >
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
                <Icon fontSize="6xl" color="primary.300">
                  <FiUser />
                </Icon>
              </Center>
            )}
          </Box>
          <VStack align="start" gap={3} flex={1}>
            <HStack w="full" justify="space-between" align="start" gap={4}>
              <Heading textStyle="h2" color="gray.800">
                {member.name}
              </Heading>
              <HStack gap={2}>
                <Badge
                  color="primary.500"
                  variant="outline"
                  rounded="full"
                  px={3}
                  py={1}
                >
                  {member.department.name}
                </Badge>
                <Button
                  size="sm"
                  variant="outline"
                  colorScheme="blue"
                  onClick={() => setIsEditOpen(true)}
                >
                  Edit
                </Button>
              </HStack>
            </HStack>
            <Text textStyle="regular" color="gray.600">
              {member.description || "No description provided."}
            </Text>
          </VStack>
        </HStack>
      </Box>

      {isEditOpen && (
        <Box
          position="fixed"
          inset={0}
          bg="blackAlpha.600"
          zIndex={1400}
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={4}
        >
          <Box bg="white" w="full" maxW="lg" rounded="xl" p={6} shadow="xl">
            <Heading textStyle="h3" color="primary.600" mb={5}>
              Edit Member
            </Heading>
            <form onSubmit={handleSubmit(onSubmit)}>
              <VStack align="stretch" gap={4}>
                <Box>
                  <Text textStyle="calloutName" color="black" mb={1}>
                    Name
                  </Text>
                  <Controller
                    name="name"
                    control={control}
                    rules={{ required: "Name is required" }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        border="1px solid"
                        borderColor="gray.200"
                        placeholder="Full Name"
                      />
                    )}
                  />
                  {errors.name && (
                    <Text color="red.500" fontSize="sm" mt={1}>
                      {errors.name.message}
                    </Text>
                  )}
                </Box>

                <Box>
                  <Text textStyle="calloutName" color="black" mb={1}>
                    Department
                  </Text>
                  <Controller
                    name="department_id"
                    control={control}
                    rules={{ required: "Department is required" }}
                    render={({ field }) => (
                      <Box
                        border="1px solid"
                        borderColor="gray.200"
                        rounded="md"
                        p={2}
                      >
                        <select
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                          style={{
                            width: "100%",
                            outline: "none",
                            background: "transparent",
                          }}
                        >
                          <option value="">Select department...</option>
                          {departments.map((dep) => (
                            <option key={dep.id} value={dep.id}>
                              {dep.name}
                            </option>
                          ))}
                        </select>
                      </Box>
                    )}
                  />
                  {errors.department_id && (
                    <Text color="red.500" fontSize="sm" mt={1}>
                      {errors.department_id.message}
                    </Text>
                  )}
                </Box>

                <Box>
                  <Text textStyle="calloutName" color="black" mb={1}>
                    Description
                  </Text>
                  <Controller
                    name="description"
                    control={control}
                    rules={{ required: "Description is required" }}
                    render={({ field }) => (
                      <textarea
                        {...field}
                        rows={4}
                        placeholder="Short bio..."
                        style={{
                          width: "100%",
                          padding: "8px",
                          border: "1px solid #E2E8F0",
                          borderRadius: "0.375rem",
                        }}
                      />
                    )}
                  />
                  {errors.description && (
                    <Text color="red.500" fontSize="sm" mt={1}>
                      {errors.description.message}
                    </Text>
                  )}
                </Box>

                <HStack justify="flex-end" pt={2}>
                  <Button
                    variant="ghost"
                    onClick={() => setIsEditOpen(false)}
                    disabled={isUpdating}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    bg="primary.500"
                    color="white"
                    _hover={{ bg: "primary.600" }}
                    disabled={isUpdating}
                  >
                    {isUpdating ? "Saving..." : "Save changes"}
                  </Button>
                </HStack>
              </VStack>
            </form>
          </Box>
        </Box>
      )}
    </>
  );
}
