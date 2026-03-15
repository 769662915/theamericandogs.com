import dynamic from "next/dynamic";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Box, Button, Container, Flex, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";

import { getCategories, getGameDetail, getHomeData } from "@/actions";
import Footer from "@/components/footer";
import GameItem from "@/components/game-item";
import Header from "@/components/header";
import Info from "@/components/info";
import SectionShell from "@/components/section-shell";
import {
  ADSENSE_CLIENT,
  ADSENSE_SLOTS,
  LOCALE_OPTIONS,
  getCategoryTheme,
} from "@/configs";
import { Locale } from "@/i18n/routing";
import { getTargetHref } from "@/utils";
import { getBrandContext } from "@/utils/brand";

const ElTemplate = dynamic(() => import("@/components/el-temlplate"), {
  ssr: false,
});

interface Props {
  params: {
    locale: Locale;
  };
}

export default async function Page({ params: { locale } }: Props) {
  const { brandDescription, brandName, brandTagline, brandWordmark } =
    getBrandContext();
  const [categories, homeData] = await Promise.all([
    getCategories(locale),
    getHomeData(locale),
  ]);
  const t = await getTranslations({ locale, namespace: "Common" });

  const heroGames = await Promise.all(
    homeData.heroGameIds.map((id) => getGameDetail(locale, id))
  );

  const categoryMap = new Map(
    categories.map((category) => [category.alias, category])
  );
  const featuredSections = homeData.featuredCategories.reduce<
    Array<{ category: (typeof categories)[number]; items: typeof homeData.newGameCards }>
  >((sections, entry) => {
    const category = categoryMap.get(entry.alias);
    if (category && entry.items.length > 0) {
      sections.push({ category, items: entry.items });
    }
    return sections;
  }, []);

  const statPills = [
    { label: t("Category"), value: categories.length },
    { label: t("Locales"), value: LOCALE_OPTIONS.length },
    { label: t("Top"), value: homeData.topGameCards.length },
  ];
  const accent = getCategoryTheme("action");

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
            rounded={{ base: "30px", md: "38px" }}
            border="1px solid"
            borderColor="rgba(242, 230, 207, 0.14)"
            bg="linear-gradient(135deg, rgba(17, 34, 53, 0.98), rgba(10, 24, 38, 0.96) 52%, rgba(108, 58, 43, 0.9))"
            px={{ base: 4, md: 7, lg: 8 }}
            py={{ base: 5, md: 7 }}
            boxShadow="0 30px 80px rgba(0, 0, 0, 0.24)"
          >
            <Box
              position="absolute"
              inset="auto auto -120px -80px"
              w="240px"
              h="240px"
              rounded="full"
              bg="rgba(215, 173, 91, 0.18)"
              filter="blur(90px)"
            />
            <Box
              position="absolute"
              top="-60px"
              right="-40px"
              w="220px"
              h="220px"
              rounded="full"
              bg="rgba(216, 93, 63, 0.2)"
              filter="blur(88px)"
            />
            <SimpleGrid
              columns={{ base: 1, lg: 12 }}
              gap={{ base: 5, md: 6, lg: 8 }}
              position="relative"
              zIndex={1}
            >
              <Stack spacing={{ base: 5, md: 6 }} gridColumn={{ lg: "span 5" }}>
                <Stack spacing={3}>
                  <Text
                    fontSize="10px"
                    fontWeight={700}
                    textTransform="uppercase"
                    letterSpacing="0.34em"
                    color="accent.gold"
                  >
                    {t("HomeEyebrow")}
                  </Text>
                  <Text
                    fontSize="xs"
                    fontWeight={700}
                    textTransform="uppercase"
                    letterSpacing="0.26em"
                    color="rgba(242, 230, 207, 0.72)"
                  >
                    {brandTagline}
                  </Text>
                  <Text
                    as="h1"
                    fontFamily="heading"
                    fontSize={{ base: "4xl", md: "6xl" }}
                    lineHeight={0.92}
                    letterSpacing={{ base: "0.05em", md: "0.08em" }}
                    textTransform="uppercase"
                    color="accent.cream"
                    maxW={{ base: "12ch", md: "11ch" }}
                  >
                    {brandWordmark}
                  </Text>
                  <Text
                    maxW="2xl"
                    color="rgba(242, 230, 207, 0.8)"
                    lineHeight={1.85}
                  >
                    {brandDescription}
                  </Text>
                </Stack>

                <Flex gap={2.5} flexWrap="wrap">
                  {statPills.map((stat) => (
                    <Box
                      key={stat.label}
                      rounded="full"
                      border="1px solid"
                      borderColor="rgba(242, 230, 207, 0.14)"
                      bg="rgba(255, 255, 255, 0.05)"
                      px={4}
                      py={2.5}
                    >
                      <Text
                        fontSize="10px"
                        textTransform="uppercase"
                        letterSpacing="0.24em"
                        color="rgba(242, 230, 207, 0.62)"
                      >
                        {stat.label}
                      </Text>
                      <Text
                        mt={1}
                        fontSize={{ base: "xl", md: "2xl" }}
                        fontWeight={700}
                        color="accent.cream"
                      >
                        {stat.value}
                      </Text>
                    </Box>
                  ))}
                </Flex>

                <HStack spacing={3} flexWrap="wrap">
                  <Button
                    as="a"
                    href="#fresh-picks"
                    bg="brand.300"
                    color="white"
                    _hover={{ bg: "brand.400", transform: "translateY(-2px)" }}
                  >
                    {t("FreshPicks")}
                  </Button>
                  <Button
                    as="a"
                    href="#top-games"
                    variant="outline"
                    borderColor="rgba(242, 230, 207, 0.18)"
                    color="accent.cream"
                    _hover={{
                      bg: "rgba(255, 255, 255, 0.06)",
                      borderColor: "rgba(242, 230, 207, 0.28)",
                    }}
                  >
                    {t("RoadhouseFavorites")}
                  </Button>
                </HStack>

                <Stack spacing={2.5}>
                  <Text
                    fontSize="10px"
                    fontWeight={700}
                    textTransform="uppercase"
                    letterSpacing="0.3em"
                    color="rgba(242, 230, 207, 0.62)"
                  >
                    {t("QuickCategories")}
                  </Text>
                  <HStack
                    spacing={2.5}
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

                      return (
                        <Box
                          key={category.id}
                          as="a"
                          href={getTargetHref(locale, `/category/${category.alias}`)}
                          display="inline-flex"
                          alignItems="center"
                          justifyContent="center"
                          h="38px"
                          px={4}
                          flexShrink={0}
                          scrollSnapAlign="start"
                          rounded="full"
                          bg={theme.accentSoft}
                          border="1px solid"
                          borderColor="rgba(242, 230, 207, 0.14)"
                          color={theme.text}
                          _hover={{
                            borderColor: theme.accent,
                            transform: "translateY(-1px)",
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
                </Stack>
              </Stack>

              <Stack gridColumn={{ lg: "span 7" }} spacing={4}>
                {heroGames[0] ? (
                  <GameItem
                    data={heroGames[0]}
                    locale={locale}
                    variant="featured"
                    accent={accent.accent}
                  />
                ) : null}
                <SimpleGrid columns={{ base: 2, md: 2 }} gap={4}>
                  {heroGames.slice(1, 3).map((game, index) => (
                    <GameItem
                      key={game.id}
                      data={game}
                      locale={locale}
                      accent={
                        index === 0
                          ? getCategoryTheme("adventure").accent
                          : getCategoryTheme("boys").accent
                      }
                    />
                  ))}
                </SimpleGrid>
              </Stack>
            </SimpleGrid>
          </Box>

          <Box
            rounded={{ base: "24px", md: "28px" }}
            border="1px solid"
            borderColor="rgba(242, 230, 207, 0.12)"
            bg="rgba(10, 22, 36, 0.82)"
            px={{ base: 3, md: 4 }}
            py={{ base: 2, md: 2.5 }}
            boxShadow="0 18px 34px rgba(0, 0, 0, 0.18)"
          >
            <ElTemplate
              id="americandogs-Home-Banner"
              className="adsbygoogle"
              data-ad-client={ADSENSE_CLIENT}
              data-ad-slot={ADSENSE_SLOTS.homeBanner}
              data-ad-format="auto"
              data-full-width-responsive="true"
              maxHeight={180}
              style={{ display: "block" }}
            />
          </Box>

          <SectionShell
            id="fresh-picks"
            title={t("FreshPicks")}
            description={t("FreshPicksDescription", { brandName })}
            accent={getCategoryTheme("adventure").accent}
          >
            <SimpleGrid columns={{ base: 2, md: 3, lg: 5 }} gap={{ base: 3, md: 4 }}>
              {homeData.newGameCards.slice(0, 10).map((game) => (
                <GameItem
                  key={game.id}
                  data={game}
                  locale={locale}
                  accent={getCategoryTheme("adventure").accent}
                />
              ))}
            </SimpleGrid>
          </SectionShell>

          <SectionShell
            id="top-games"
            title={t("RoadhouseFavorites")}
            description={t("RoadhouseFavoritesDescription")}
            accent={getCategoryTheme("shooting").accent}
          >
            <SimpleGrid columns={{ base: 2, md: 3, lg: 5 }} gap={{ base: 3, md: 4 }}>
              {homeData.topGameCards.slice(0, 10).map((game) => (
                <GameItem
                  key={game.id}
                  data={game}
                  locale={locale}
                  accent={getCategoryTheme("shooting").accent}
                />
              ))}
            </SimpleGrid>
          </SectionShell>

          {featuredSections.map(({ category, items }) => {
            const theme = getCategoryTheme(category.alias);

            return (
              <SectionShell
                key={category.id}
                title={t("Games", { category: category.name })}
                description={t("BrowseCategory")}
                accent={theme.accent}
                action={
                  <Button
                    as="a"
                    href={getTargetHref(locale, `/category/${category.alias}`)}
                    size="sm"
                    variant="outline"
                    borderColor="rgba(242, 230, 207, 0.18)"
                    color="accent.cream"
                    _hover={{
                      bg: "rgba(255, 255, 255, 0.06)",
                    }}
                  >
                    {t("More")}
                  </Button>
                }
              >
                <SimpleGrid
                  columns={{ base: 2, md: 3, lg: 4, xl: 5 }}
                  gap={{ base: 3, md: 4 }}
                >
                  {items.slice(0, 10).map((game) => (
                    <GameItem
                      key={game.id}
                      data={game}
                      locale={locale}
                      accent={theme.accent}
                    />
                  ))}
                </SimpleGrid>
              </SectionShell>
            );
          })}

          <Info locale={locale} />
        </Stack>
      </Container>
      <Footer locale={locale} />
    </>
  );
}
