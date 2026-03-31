import { Button, Card, Heading, Stack, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <Card.Root maxW="560px" mx="auto" variant="outline">
      <Card.Body>
        <Stack gap={4} align="start">
          <Heading size="lg">Page Not Found</Heading>
          <Text color="fg.muted">
            The route you tried to access does not exist.
          </Text>
          <Button asChild colorPalette="teal">
            <Link to="/">Go back home</Link>
          </Button>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
}
