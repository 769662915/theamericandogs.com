import dayjs from "dayjs";
import { getTranslations } from "next-intl/server";

import { Box, Container, Flex, Link as ChakraLink, Stack, Text } from "@chakra-ui/react";

import { Locale } from "@/i18n/routing";
import { getPathname } from "@/i18n/routing";
import { getBrandContext } from "@/utils/brand";

export default async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Common" });
  const { brandDomain, brandEmail, brandName, brandTagline } = getBrandContext();
  const privacyHref = getPathname({ locale, href: "/privacy-policy" });

  return (
    <Box
      as="footer"
      w="full"
      borderTop="1px solid"
      borderColor="rgba(242, 230, 207, 0.12)"
      bg="rgba(7, 18, 29, 0.78)"
      backdropFilter="blur(14px)"
    >
      <Container maxW="container.xl" py={{ base: 6, md: 7 }} px={{ base: 4, md: 6 }}>
        <Flex
          rounded="30px"
          border="1px solid"
          borderColor="rgba(242, 230, 207, 0.14)"
          bg="linear-gradient(135deg, rgba(17, 34, 53, 0.96), rgba(10, 24, 38, 0.92))"
          px={{ base: 4, md: 6 }}
          py={{ base: 4, md: 5 }}
          align={{ base: "stretch", md: "center" }}
          justify="space-between"
          direction={{ base: "column", md: "row" }}
          gap={4}
          boxShadow="0 18px 38px rgba(0, 0, 0, 0.2)"
        >
          <Stack spacing={1.5} align={{ base: "center", md: "flex-start" }}>
            <Text
              fontSize="10px"
              textTransform="uppercase"
              letterSpacing="0.32em"
              color="accent.gold"
            >
              Roadhouse Line
            </Text>
            <Text color="accent.cream" fontWeight={700} fontSize={{ base: "lg", md: "xl" }}>
              {brandName}
            </Text>
            <Text color="rgba(242, 230, 207, 0.72)" fontSize="sm">
              {brandTagline} · {brandDomain}
            </Text>
            <Flex
              direction={{ base: "column", sm: "row" }}
              align={{ base: "center", sm: "center" }}
              gap={{ base: 1.5, sm: 3 }}
            >
              <ChakraLink
                href={privacyHref}
                color="accent.gold"
                fontSize="sm"
                fontWeight={600}
                textDecoration="underline"
                textUnderlineOffset="4px"
              >
                {t("PrivacyPolicy")}
              </ChakraLink>
              <ChakraLink
                href={`mailto:${brandEmail}`}
                color="rgba(242, 230, 207, 0.76)"
                fontSize="sm"
                _hover={{ color: "accent.cream" }}
              >
                {brandEmail}
              </ChakraLink>
            </Flex>
          </Stack>
          <Text textAlign={{ base: "center", md: "right" }} color="rgba(242, 230, 207, 0.78)">
            © {dayjs().format("YYYY")} {brandName}. Built for quick browser runs, late-night garage picks, and zero-install play.
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}
