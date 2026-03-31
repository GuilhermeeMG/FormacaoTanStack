import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Container, VStack, Heading, Input, Button, Center, Spinner, Text, Box } from "@chakra-ui/react";
import { useDepartments, useCreateMember } from "../services/membersService";
import type { CreateMemberPayload } from "../types/memberTypes";

export function CreateMemberPage() {
  const navigate = useNavigate();
  const { data: departments = [], isLoading: depsLoading } = useDepartments();
  const { mutateAsync: createMember, isPending } = useCreateMember();

  const { control, handleSubmit, formState: { errors } } = useForm<CreateMemberPayload>({
    defaultValues: {
      name: "",
      description: "",
      debt: 0,
    }
  });

  const onSubmit = async (data: CreateMemberPayload) => {
    try {
      const payload = {
        ...data,
        debt: Number(data.debt),
        department_id: Number(data.department_id)
      };
      const newMember = await createMember(payload);
      navigate(`/member/${newMember.id}`);
    } catch (error) {
      console.error(error);
      alert("Failed to create member. Ensure your backend accepts the request.");
    }
  };

  if (depsLoading) return <Center p={10}><Spinner /></Center>;

  return (
    <Container maxW="2xl" py={8}>
      <VStack align="stretch" gap={8} p={8} bg="white" rounded="2xl" shadow="sm">
        <Heading textStyle="h2" color="primary.600">Create New Member</Heading>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <VStack gap={5} align="stretch">
            
            <Box>
              <Text textStyle="calloutName" color="black" mb={1}>Name</Text>
              <Controller
                name="name"
                control={control}
                rules={{ required: "Name is required" }}
                render={({ field }) => (
                  <Input 
                    {...field}
                    placeholder="Full Name" 
                    border="1px solid" borderColor="gray.200"
                  />
                )}
              />
              {errors.name && <Text color="red.500" fontSize="sm" mt={1}>{errors.name.message}</Text>}
            </Box>

            <Box>
              <Text textStyle="calloutName" color="black" mb={1}>Department</Text>
              <Controller
                name="department_id"
                control={control}
                rules={{ required: "Department is required" }}
                render={({ field }) => (
                  <Box border="1px solid" borderColor="gray.200" rounded="md" p={2}>
                    <select 
                      {...field}
                      style={{ width: "100%", outline: "none", background: "transparent" }}
                    >
                      <option value="">Select department...</option>
                      {departments.map(dep => (
                        <option key={dep.id} value={dep.id}>{dep.name}</option>
                      ))}
                    </select>
                  </Box>
                )}
              />
              {errors.department_id && <Text color="red.500" fontSize="sm" mt={1}>{errors.department_id.message}</Text>}
            </Box>

            <Box>
              <Text textStyle="calloutName" color="black" mb={1}>Description</Text>
              <Controller
                name="description"
                control={control}
                rules={{ required: "Description is required" }}
                render={({ field }) => (
                  <textarea 
                    {...field}
                    placeholder="Short bio..." 
                    rows={4}
                    color="white"
                    style={{ width: "100%", padding: "8px", border: "1px solid #E2E8F0", borderRadius: "0.375rem" }}
                  />
                )}
              />
              {errors.description && <Text color="red.500" fontSize="sm" mt={1}>{errors.description.message}</Text>}
            </Box>

            <Box>
              <Text textStyle="calloutName" color="black" mb={1}>Initial Debt (€)</Text>
              <Controller
                name="debt"
                control={control}
                rules={{ required: "Debt is required", min: { value: 0, message: "Debt cannot be negative" } }}
                render={({ field }) => (
                  <Input 
                    type="number"
                    {...field}
                    border="1px solid" borderColor="gray.200"
                  />
                )}
              />
              {errors.debt && <Text color="red.500" fontSize="sm" mt={1}>{errors.debt.message}</Text>}
            </Box>

            <Button 
              type="submit" 
              bg="primary.500" 
              color="white" 
              _hover={{ bg: "primary.600" }}
              disabled={isPending}
              mt={4}
            >
              {isPending ? "Creating..." : "Create Member"}
            </Button>

          </VStack>
        </form>
      </VStack>
    </Container>
  );
}
