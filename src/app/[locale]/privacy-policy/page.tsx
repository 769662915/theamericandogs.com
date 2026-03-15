import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Tag,
  Text,
} from "@chakra-ui/react";

import { getCategories } from "@/actions";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { Locale } from "@/i18n/routing";
import { BRAND_DOMAIN, BRAND_EMAIL, getBrandContext } from "@/utils/brand";

interface Props {
  params: {
    locale: Locale;
  };
}

const sectionKeys = [
  "overview",
  "collect",
  "use",
  "ads",
  "cookies",
  "children",
  "retention",
  "rights",
  "changes",
  "contact",
] as const;

const isDefined = (value: string | null): value is string => value !== null;

export async function generateMetadata({
  params: { locale },
}: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "PrivacyPolicy" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function PrivacyPolicyPage({
  params: { locale },
}: Props) {
  const categories = await getCategories(locale);
  const t = await getTranslations({ locale, namespace: "PrivacyPolicy" });
  const { brandName } = getBrandContext();

  const cards = [
    {
      key: "website",
      label: t("cards.websiteLabel"),
      value: BRAND_DOMAIN,
      detail: t("cards.websiteDetail"),
    },
    {
      key: "contact",
      label: t("cards.contactLabel"),
      value: BRAND_EMAIL,
      detail: t("cards.contactDetail"),
    },
    {
      key: "services",
      label: t("cards.servicesLabel"),
      value: t("cards.servicesValue"),
      detail: t("cards.servicesDetail"),
    },
  ];

  const sections = sectionKeys.map((key) => ({
    key,
    title: t(`sections.${key}.title`),
    paragraphs: [
      t(`sections.${key}.body1`, {
        brandName,
        domain: BRAND_DOMAIN,
        email: BRAND_EMAIL,
      }),
      t.has(`sections.${key}.body2`)
        ? t(`sections.${key}.body2`, {
            brandName,
            domain: BRAND_DOMAIN,
            email: BRAND_EMAIL,
          })
        : null,
      t.has(`sections.${key}.body3`)
        ? t(`sections.${key}.body3`, {
            brandName,
            domain: BRAND_DOMAIN,
            email: BRAND_EMAIL,
          })
        : null,
      t.has(`sections.${key}.body4`)
        ? t(`sections.${key}.body4`, {
            brandName,
            domain: BRAND_DOMAIN,
            email: BRAND_EMAIL,
          })
        : null,
    ].filter(isDefined),
  }));

  return (
    <>
      <Suspense fallback={null}>
        <Header categories={categories} />
      </Suspense>
      <Container
        maxW="container.xl"
        px={{ base: 4, md: 6 }}
        py={{ base: 4, md: 6, lg: 7 }}
      >
        <Stack spacing={{ base: 5, md: 6 }}>
          <Box
            position="relative"
            overflow="hidden"
            rounded={{ base: "30px", md: "36px" }}
            border="1px solid"
            borderColor="rgba(242, 230, 207, 0.14)"
            bg="linear-gradient(135deg, rgba(17, 34, 53, 0.98), rgba(10, 24, 38, 0.95) 50%, rgba(108, 58, 43, 0.9))"
            px={{ base: 5, md: 7, lg: 8 }}
            py={{ base: 5, md: 7 }}
            boxShadow="0 28px 72px rgba(0, 0, 0, 0.24)"
          >
            <Box
              position="absolute"
              top="-90px"
              right="-30px"
              w="260px"
              h="260px"
              rounded="full"
              bg="rgba(215, 173, 91, 0.16)"
              filter="blur(100px)"
            />
            <Stack spacing={{ base: 5, md: 6 }} position="relative" zIndex={1}>
              <Stack spacing={3} maxW="4xl">
                <Text
                  fontSize="10px"
                  fontWeight={700}
                  textTransform="uppercase"
                  letterSpacing="0.34em"
                  color="accent.gold"
                >
                  {t("eyebrow")}
                </Text>
                <Text
                  as="h1"
                  fontFamily="heading"
                  fontSize={{ base: "3xl", md: "5xl" }}
                  lineHeight={0.96}
                  letterSpacing="0.05em"
                  textTransform="uppercase"
                  color="accent.cream"
                  maxW="12ch"
                >
                  {t("title", { brandName })}
                </Text>
                <Text maxW="4xl" color="rgba(242, 230, 207, 0.78)" lineHeight={1.9}>
                  {t("summary", { domain: BRAND_DOMAIN })}
                </Text>
                <Tag
                  alignSelf="flex-start"
                  px={4}
                  py={2}
                  rounded="full"
                  bg="rgba(216, 93, 63, 0.12)"
                  border="1px solid"
                  borderColor="rgba(242, 230, 207, 0.16)"
                  color="accent.cream"
                  fontSize="sm"
                  fontWeight={600}
                >
                  {t("updatedLabel")}: {t("updatedAt")}
                </Tag>
              </Stack>

              <SimpleGrid columns={{ base: 1, md: 3 }} gap={4}>
                {cards.map((card) => (
                  <Box
                    key={card.key}
                    rounded="28px"
                    border="1px solid"
                    borderColor="rgba(242, 230, 207, 0.14)"
                    bg="rgba(255, 255, 255, 0.05)"
                    px={{ base: 4, md: 5 }}
                    py={{ base: 4, md: 5 }}
                    boxShadow="0 18px 42px rgba(0, 0, 0, 0.14)"
                  >
                    <Text
                      fontSize="10px"
                      fontWeight={700}
                      textTransform="uppercase"
                      letterSpacing="0.28em"
                      color="rgba(242, 230, 207, 0.6)"
                    >
                      {card.label}
                    </Text>
                    <Text
                      mt={3}
                      fontSize={{ base: "lg", md: "xl" }}
                      fontWeight={700}
                      color="accent.cream"
                      wordBreak="break-word"
                    >
                      {card.value}
                    </Text>
                    <Text mt={2} fontSize="sm" lineHeight={1.8} color="rgba(242, 230, 207, 0.76)">
                      {card.detail}
                    </Text>
                  </Box>
                ))}
              </SimpleGrid>

              <Stack spacing={3}>
                <Text
                  fontSize="10px"
                  fontWeight={700}
                  textTransform="uppercase"
                  letterSpacing="0.28em"
                  color="rgba(242, 230, 207, 0.6)"
                >
                  {t("tocLabel")}
                </Text>
                <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 5 }} gap={3}>
                  {sections.map((section) => (
                    <Box
                      as="a"
                      key={section.key}
                      href={`#${section.key}`}
                      rounded="full"
                      border="1px solid"
                      borderColor="rgba(242, 230, 207, 0.14)"
                      bg="rgba(255, 255, 255, 0.05)"
                      px={4}
                      py={3}
                      fontSize="sm"
                      fontWeight={600}
                      color="accent.cream"
                      _hover={{
                        bg: "rgba(216, 93, 63, 0.12)",
                        borderColor: "rgba(216, 93, 63, 0.32)",
                      }}
                    >
                      {section.title}
                    </Box>
                  ))}
                </SimpleGrid>
              </Stack>
            </Stack>
          </Box>

          <Stack spacing={4}>
            {sections.map((section) => (
              <Box
                id={section.key}
                key={section.key}
                rounded={{ base: "24px", md: "28px" }}
                border="1px solid"
                borderColor="rgba(242, 230, 207, 0.12)"
                bg="linear-gradient(180deg, rgba(13, 26, 41, 0.95), rgba(10, 22, 36, 0.92))"
                px={{ base: 4, md: 5, lg: 6 }}
                py={{ base: 4, md: 5, lg: 6 }}
                boxShadow="0 18px 42px rgba(0, 0, 0, 0.16)"
                scrollMarginTop="110px"
              >
                <Stack spacing={3.5}>
                  <Text
                    fontSize={{ base: "xl", md: "2xl" }}
                    fontWeight={700}
                    color="accent.cream"
                  >
                    {section.title}
                  </Text>
                  <Stack spacing={3}>
                    {section.paragraphs.map((paragraph, index) => (
                      <Text
                        key={`${section.key}-${index}`}
                        lineHeight={1.9}
                        color="rgba(242, 230, 207, 0.78)"
                      >
                        {paragraph}
                      </Text>
                    ))}
                  </Stack>
                </Stack>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Container>
      <Footer locale={locale} />
    </>
  );
}
