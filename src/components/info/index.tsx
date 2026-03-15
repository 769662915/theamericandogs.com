import { Box, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { getTranslations } from "next-intl/server";

import { Locale } from "@/i18n/routing";
import { getBrandContext } from "@/utils/brand";

const faqKeys = ["games", "launch", "devices", "brand"] as const;

export default async function Info({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Info" });
  const { brandName } = getBrandContext();

  const faqs = faqKeys.map((key, index) => ({
    key,
    index,
    question: t(`items.${key}.question`, { brandName }),
    answer: t(`items.${key}.answer`, { brandName }),
  }));

  return (
    <Box py={{ base: 1, md: 2 }}>
      <Stack spacing={3} mb={{ base: 4, md: 5 }}>
        <Text
          fontSize="10px"
          fontWeight={700}
          textTransform="uppercase"
          letterSpacing="0.32em"
          color="accent.gold"
        >
          {t("eyebrow")}
        </Text>
        <Text
          as="h2"
          fontFamily="heading"
          fontSize={{ base: "2xl", md: "4xl" }}
          lineHeight={0.98}
          letterSpacing="0.05em"
          textTransform="uppercase"
          color="accent.cream"
          maxW="14ch"
        >
          {t("title", { brandName })}
        </Text>
        <Text maxW="3xl" lineHeight={1.85} color="rgba(242, 230, 207, 0.76)">
          {t("description", { brandName })}
        </Text>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 4, lg: 5 }}>
        {faqs.map((faq) => (
          <Box
            key={faq.key}
            rounded="28px"
            border="1px solid"
            borderColor="rgba(242, 230, 207, 0.12)"
            bg="linear-gradient(180deg, rgba(14, 28, 43, 0.96), rgba(10, 22, 36, 0.92))"
            px={{ base: 4, md: 5 }}
            py={{ base: 4, md: 5 }}
            boxShadow="0 18px 42px rgba(0, 0, 0, 0.18)"
          >
            <Stack spacing={3}>
              <Text
                fontSize="10px"
                fontWeight={700}
                textTransform="uppercase"
                letterSpacing="0.28em"
                color="brand.300"
              >
                0{faq.index + 1}
              </Text>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                fontWeight={700}
                color="accent.cream"
                lineHeight={1.25}
              >
                {faq.question}
              </Text>
              <Text lineHeight={1.85} color="rgba(242, 230, 207, 0.78)">
                {faq.answer}
              </Text>
            </Stack>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
