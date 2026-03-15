import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Box, Container, Flex, SimpleGrid, Stack, Text } from "@chakra-ui/react";

import CategoryPagination from "@/components/category-pagination";
import Footer from "@/components/footer";
import GameItem from "@/components/game-item";
import Header from "@/components/header";
import Info from "@/components/info";
import SectionShell from "@/components/section-shell";
import { getCategoryTheme } from "@/configs";
import { Locale } from "@/i18n/routing";
import { CategoryPageRecord, CategoryRecord } from "@/services/data";

interface CategoryPageViewProps {
  categories: CategoryRecord[];
  locale: Locale;
  pageData: CategoryPageRecord;
}

export default async function CategoryPageView({
  categories,
  locale,
  pageData,
}: CategoryPageViewProps) {
  const t = await getTranslations({ locale, namespace: "Common" });
  const theme = getCategoryTheme(pageData.category.alias);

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
            rounded={{ base: "28px", md: "34px" }}
            border="1px solid"
            borderColor="rgba(242, 230, 207, 0.14)"
            bg={theme.hero}
            px={{ base: 5, md: 7, lg: 8 }}
            py={{ base: 5, md: 6 }}
            boxShadow="0 24px 58px rgba(0, 0, 0, 0.2)"
          >
            <Box
              position="absolute"
              inset="auto -30px -100px auto"
              w="220px"
              h="220px"
              rounded="full"
              bg={theme.accent}
              opacity={0.14}
              filter="blur(88px)"
            />
            <Stack spacing={3} position="relative" zIndex={1}>
              <Text
                fontSize="10px"
                fontWeight={700}
                textTransform="uppercase"
                letterSpacing="0.32em"
                color={theme.accent}
              >
                {t("BrowseCategory")}
              </Text>
              <Text
                as="h1"
                fontFamily="heading"
                fontSize={{ base: "4xl", md: "5xl" }}
                lineHeight={0.95}
                letterSpacing="0.06em"
                textTransform="uppercase"
                color={theme.text}
                maxW="12ch"
              >
                {pageData.category.name}
              </Text>
              <Flex gap={3} flexWrap="wrap" align="center">
                <Text
                  px={4}
                  py={2}
                  rounded="full"
                  border="1px solid"
                  borderColor="rgba(242, 230, 207, 0.18)"
                  bg="rgba(255, 255, 255, 0.06)"
                  color={theme.text}
                  fontSize="sm"
                  fontWeight={700}
                >
                  {pageData.totalItems} {t("GamesCount")}
                </Text>
                <Text color={theme.muted}>{t("PageOf", { page: pageData.page, total: pageData.totalPages })}</Text>
              </Flex>
            </Stack>
          </Box>

          <SectionShell
            title={t("Games", { category: pageData.category.name })}
            description={t("CategoryGridDescription")}
            accent={theme.accent}
            action={
              <CategoryPagination
                alias={pageData.category.alias}
                currentPage={pageData.page}
                totalPages={pageData.totalPages}
                locale={locale}
              />
            }
          >
            <Stack spacing={{ base: 5, md: 6 }}>
              <SimpleGrid
                columns={{ base: 2, md: 3, lg: 4, xl: 5 }}
                gap={{ base: 3, md: 4 }}
              >
                {pageData.items.map((item) => (
                  <GameItem
                    key={item.id}
                    data={item}
                    locale={locale}
                    accent={theme.accent}
                  />
                ))}
              </SimpleGrid>

              <CategoryPagination
                alias={pageData.category.alias}
                currentPage={pageData.page}
                totalPages={pageData.totalPages}
                locale={locale}
              />
            </Stack>
          </SectionShell>

          <Info locale={locale} />
        </Stack>
      </Container>
      <Footer locale={locale} />
    </>
  );
}
