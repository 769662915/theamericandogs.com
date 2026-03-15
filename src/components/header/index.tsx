"use client";

import { PropsWithChildren } from "react";
import { Box, Flex, HStack } from "@chakra-ui/react";
import { usePathname, useSearchParams } from "next/navigation";

import BrandLockup from "@/components/brand-lockup";
import { getCategoryTheme } from "@/configs";
import { Link } from "@/i18n/routing";
import { CategoryRecord } from "@/services/data";
import { getNavigationHref } from "@/utils";

import LocaleSwitcher from "./locale-switcher";
import SideNav from "./side-nav";

function DesktopNavlink({
  href,
  children,
  active,
  accent,
}: PropsWithChildren<{
  href: string;
  active?: boolean;
  accent?: string;
}>) {
  return (
    <Box
      as={Link}
      href={href}
      display="inline-flex"
      alignItems="center"
      justifyContent="center"
      h="44px"
      px={4.5}
      borderRadius="full"
      border="1px solid"
      borderColor={active ? accent : "rgba(242, 230, 207, 0.14)"}
      bg={active ? "rgba(216, 93, 63, 0.12)" : "rgba(255, 255, 255, 0.04)"}
      color="accent.cream"
      boxShadow={
        active
          ? `0 0 0 1px ${accent} inset, 0 14px 32px rgba(0, 0, 0, 0.22)`
          : "0 10px 20px rgba(0, 0, 0, 0.08)"
      }
      _hover={{
        bg: "rgba(216, 93, 63, 0.1)",
        borderColor: accent ?? "brand.300",
      }}
      _active={{
        transform: "translateY(1px)",
      }}
    >
      {children}
    </Box>
  );
}

export default function Header({
  categories,
}: {
  categories: CategoryRecord[];
}) {
  const pathname = usePathname() ?? "";
  const searchParams = useSearchParams();
  const channel = searchParams.get("channel");
  const activeCategory = pathname.match(/\/category\/([^/?#]+)/)?.[1];

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex="sticky"
      backdropFilter="blur(24px)"
      bg="rgba(8, 19, 31, 0.82)"
      borderBottom="1px solid"
      borderColor="rgba(242, 230, 207, 0.1)"
      boxShadow="0 12px 36px rgba(0, 0, 0, 0.22)"
    >
      <Flex
        maxW="container.xl"
        mx="auto"
        px={{ base: 4, md: 6 }}
        py={{ base: 3, md: 3.5 }}
        align="center"
        gap={{ base: 3, md: 5 }}
      >
        <Box
          as={Link}
          href={getNavigationHref("/", channel)}
          minW={0}
          maxW="calc(100vw - 94px)"
          rounded="26px"
          border="1px solid"
          borderColor="rgba(242, 230, 207, 0.16)"
          bg="linear-gradient(135deg, rgba(18, 34, 54, 0.98), rgba(12, 28, 43, 0.92))"
          px={{ base: 3, md: 4 }}
          py={{ base: 2.5, md: 3 }}
          boxShadow="0 18px 32px rgba(0, 0, 0, 0.2)"
          overflow="hidden"
        >
          <BrandLockup compact size="sm" />
        </Box>

        <Flex flex={1} hideBelow="lg" justify="space-between" align="center" gap={4}>
          <HStack spacing={3} flexWrap="wrap">
            {categories.map((category) => {
              const theme = getCategoryTheme(category.alias);

              return (
                <DesktopNavlink
                  href={getNavigationHref(`/category/${category.alias}`, channel)}
                  key={category.id}
                  active={activeCategory === category.alias}
                  accent={theme.accent}
                >
                  {category.name}
                </DesktopNavlink>
              );
            })}
          </HStack>
          <LocaleSwitcher />
        </Flex>

        <Flex hideFrom="lg" justifyContent="flex-end" flex={1}>
          <SideNav categories={categories} />
        </Flex>
      </Flex>

      <Box hideFrom="lg" px={4} pb={3}>
        <HStack
          spacing={2}
          overflowX="auto"
          sx={{
            touchAction: "pan-x",
            WebkitOverflowScrolling: "touch",
            overscrollBehaviorX: "contain",
            scrollSnapType: "x proximity",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {categories.map((category) => {
            const theme = getCategoryTheme(category.alias);
            const active = activeCategory === category.alias;

            return (
              <Box
                key={category.id}
                as={Link}
                href={getNavigationHref(`/category/${category.alias}`, channel)}
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                h="38px"
                px={4}
                flexShrink={0}
                scrollSnapAlign="start"
                border="1px solid"
                borderColor={active ? theme.accent : "rgba(242, 230, 207, 0.12)"}
                bg={active ? theme.accentSoft : "rgba(255, 255, 255, 0.04)"}
                color={active ? theme.text : "rgba(242, 230, 207, 0.86)"}
                boxShadow={active ? `0 0 0 1px ${theme.accent} inset` : "none"}
                _hover={{
                  bg: theme.accentSoft,
                  borderColor: theme.accent,
                }}
                _active={{
                  transform: "translateY(1px)",
                }}
              >
                {category.name}
              </Box>
            );
          })}
        </HStack>
      </Box>
    </Box>
  );
}
