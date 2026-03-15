import { ReactNode } from "react";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";

interface SectionShellProps {
  id?: string;
  title: ReactNode;
  accent?: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

export default function SectionShell({
  id,
  title,
  accent = "#D85D3F",
  description,
  action,
  children,
}: SectionShellProps) {
  return (
    <Box
      id={id}
      position="relative"
      overflow="hidden"
      rounded={{ base: "28px", md: "34px" }}
      border="1px solid"
      borderColor="rgba(242, 230, 207, 0.12)"
      bg="linear-gradient(180deg, rgba(13, 26, 41, 0.95), rgba(10, 22, 36, 0.92))"
      boxShadow="0 24px 80px rgba(0, 0, 0, 0.24)"
      backdropFilter="blur(18px)"
      _before={{
        content: '""',
        position: "absolute",
        insetX: { base: 4, md: 6 },
        top: { base: 4, md: 5 },
        h: "4px",
        rounded: "full",
        bg: accent,
        opacity: 0.96,
      }}
    >
      <Box
        position="absolute"
        inset="auto -40px -80px auto"
        w="220px"
        h="220px"
        rounded="full"
        bg={accent}
        filter="blur(88px)"
        opacity={0.08}
        pointerEvents="none"
      />
      <Box p={{ base: 4, md: 6, lg: 7 }}>
        <Flex
          gap={4}
          align={{ base: "flex-start", md: "center" }}
          justify="space-between"
          direction={{ base: "column", md: "row" }}
          mb={{ base: 4, md: 5 }}
        >
          <Box>
            <Heading
              fontSize={{ base: "xl", md: "2xl" }}
              lineHeight={1.1}
              letterSpacing="0.04em"
              color="accent.cream"
              textTransform="uppercase"
            >
              {title}
            </Heading>
            {description ? (
              <Text mt={2} maxW="3xl" color="rgba(242, 230, 207, 0.72)" fontSize="sm" lineHeight={1.8}>
                {description}
              </Text>
            ) : null}
          </Box>
          {action}
        </Flex>
        {children}
      </Box>
    </Box>
  );
}
