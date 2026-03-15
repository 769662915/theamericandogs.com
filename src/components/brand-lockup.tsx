import { useId } from "react";
import { Box, HStack, Stack, Text } from "@chakra-ui/react";

import { BRAND_TAGLINE, BRAND_WORDMARK } from "@/utils/brand";

interface BrandLockupProps {
  size?: "sm" | "md";
  compact?: boolean;
}

const sizes = {
  sm: {
    badge: "44px",
    title: "lg",
    subtitle: "10px",
    gap: 3,
    spacing: 1,
  },
  md: {
    badge: "56px",
    title: "2xl",
    subtitle: "11px",
    gap: 3.5,
    spacing: 1,
  },
} as const;

function DogBadge({ size }: { size: string }) {
  const gradientId = useId();

  return (
    <Box as="svg" viewBox="0 0 96 96" w={size} h={size} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="16" y1="12" x2="80" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#17344A" />
          <stop offset="0.6" stopColor="#0F2439" />
          <stop offset="1" stopColor="#0A1828" />
        </linearGradient>
      </defs>
      <path
        d="M48 6 78 15c3 1 5 4 5 7v25c0 21-13 34-35 43C26 81 13 68 13 47V22c0-3 2-6 5-7L48 6Z"
        fill={`url(#${gradientId})`}
        stroke="#F2E6CF"
        strokeOpacity="0.28"
        strokeWidth="2"
      />
      <path
        d="M48 18c12 0 22 9 24 21 1 8-1 18-7 24-5 5-11 8-17 8s-12-3-17-8c-6-6-8-16-7-24 2-12 12-21 24-21Z"
        fill="#F2E6CF"
        fillOpacity="0.92"
      />
      <path d="M32 28 22 20l1 18 10 4Z" fill="#F2E6CF" />
      <path d="M64 28 74 20l-1 18-10 4Z" fill="#F2E6CF" />
      <path
        d="M35 46c0-7 6-12 13-12s13 5 13 12v10c0 4-3 8-7 8H42c-4 0-7-4-7-8V46Z"
        fill="#122236"
      />
      <circle cx="41" cy="45" r="2.6" fill="#F2E6CF" />
      <circle cx="55" cy="45" r="2.6" fill="#F2E6CF" />
      <path d="M48 49 44 55h8l-4-6Z" fill="#D85D3F" />
      <path
        d="M30 72c7-6 13-8 18-8 6 0 12 2 18 8"
        fill="none"
        stroke="#D7AD5B"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M18 69h60"
        fill="none"
        stroke="#D85D3F"
        strokeWidth="5"
        strokeLinecap="round"
        strokeOpacity="0.92"
      />
    </Box>
  );
}

export default function BrandLockup({ size = "md", compact = false }: BrandLockupProps) {
  const current = sizes[size];

  return (
    <HStack spacing={current.gap} align="center">
      <Box
        rounded="22px"
        border="1px solid"
        borderColor="rgba(242, 230, 207, 0.18)"
        bg="linear-gradient(180deg, rgba(18, 34, 54, 0.98), rgba(11, 25, 40, 0.94))"
        px={size === "sm" ? 1 : 1.5}
        py={size === "sm" ? 1 : 1.5}
        boxShadow="0 10px 24px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(216, 93, 63, 0.08) inset"
        flexShrink={0}
      >
        <DogBadge size={current.badge} />
      </Box>

      <Stack spacing={current.spacing} minW={0}>
        <Text
          fontFamily="heading"
          fontSize={{ base: size === "sm" ? "md" : "xl", md: current.title }}
          lineHeight={0.96}
          letterSpacing={{ base: "0.08em", md: "0.12em" }}
          textTransform="uppercase"
          color="accent.cream"
          whiteSpace="nowrap"
        >
          {BRAND_WORDMARK}
        </Text>
        <Text
          display={{ base: compact ? "none" : "block", sm: "block" }}
          fontSize={current.subtitle}
          lineHeight={1.3}
          textTransform="uppercase"
          letterSpacing={{ base: "0.18em", md: "0.24em" }}
          color="rgba(242, 230, 207, 0.72)"
          whiteSpace="nowrap"
        >
          {BRAND_TAGLINE}
        </Text>
      </Stack>
    </HStack>
  );
}
