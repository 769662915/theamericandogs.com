import dynamic from "next/dynamic";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { FaCirclePlay } from "react-icons/fa6";
import {
  Box,
  Button,
  Container,
  HStack,
  SimpleGrid,
  Stack,
  Tag,
  Text,
} from "@chakra-ui/react";

import {
  getCategories,
  getCategoryPage,
  getGameDetail,
  getRouteManifest,
  getStaticLocales,
} from "@/actions";
import Footer from "@/components/footer";
import GameItem from "@/components/game-item";
import Header from "@/components/header";
import Info from "@/components/info";
import SectionShell from "@/components/section-shell";
import StarRating from "@/components/star-rating";
import { ADSENSE_CLIENT, ADSENSE_SLOTS, getCategoryTheme } from "@/configs";
import { Locale } from "@/i18n/routing";
import { getTargetHref, sanitizeGameDescription } from "@/utils";

const ElTemplate = dynamic(() => import("@/components/el-temlplate"), {
  ssr: false,
});

interface Props {
  params: {
    locale: Locale;
    slug: string;
  };
}

export async function generateStaticParams() {
  const locales = getStaticLocales();
  const params = await Promise.all(
    locales.map(async (locale) => {
      const routes = await getRouteManifest(locale);

      return routes.detailIds.map((id) => ({
        locale,
        slug: id,
      }));
    })
  );

  return params.flat();
}

const getLikes = () => {
  const min = 3;
  const max = 5;
  const number = Math.random() * (max - min) + min;
  return parseFloat(number.toFixed(1));
};

const getShortDescription = (description: string) => {
  if (description.length <= 220) {
    return description;
  }

  const match = description.match(/^(.{0,220}?[.!?])\s/);
  return (match?.[1] ?? `${description.slice(0, 217)}...`).trim();
};

export default async function Page({ params: { locale, slug } }: Props) {
  const [categories, game] = await Promise.all([
    getCategories(locale),
    getGameDetail(locale, slug),
  ]);
  const t = await getTranslations({ locale, namespace: "Common" });

  const category = categories.find((item) => item.id === game.categoryId);
  if (!category) {
    return null;
  }

  const theme = getCategoryTheme(category.alias);
  const description = sanitizeGameDescription(game.description);
  const shortDescription = getShortDescription(description);
  const instructions = sanitizeGameDescription(game.instructions ?? "");
  const recommendationPage = await getCategoryPage(locale, category.alias, 1);
  const typeGames = (recommendationPage?.items ?? [])
    .filter((item) => item.id !== slug)
    .slice(0, 10);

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
            bg={theme.hero}
            boxShadow="0 28px 70px rgba(0, 0, 0, 0.22)"
          >
            <Box
              position="absolute"
              inset={0}
              bgImage={`linear-gradient(135deg, rgba(10, 23, 38, 0.92), rgba(10, 23, 38, 0.74)), url(${game.image})`}
              bgSize="cover"
              bgPosition="center"
              opacity={0.34}
            />
            <SimpleGrid columns={{ base: 1, lg: 12 }} gap={{ base: 0, lg: 8 }} position="relative" zIndex={1}>
              <Box
                gridColumn={{ lg: "span 4" }}
                px={{ base: 5, md: 7 }}
                pt={{ base: 5, md: 7 }}
                pb={{ base: 2, lg: 7 }}
                display="flex"
                justifyContent={{ base: "center", lg: "flex-start" }}
              >
                <Box
                  rounded={{ base: "26px", md: "30px" }}
                  overflow="hidden"
                  border="1px solid"
                  borderColor="rgba(242, 230, 207, 0.18)"
                  boxShadow="0 18px 44px rgba(0, 0, 0, 0.24)"
                  maxW={{ base: "260px", md: "320px" }}
                  w="full"
                >
                  <Image
                    alt={game.name}
                    width={640}
                    height={640}
                    src={game.image}
                    priority={false}
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </Box>
              </Box>

              <Stack
                gridColumn={{ lg: "span 8" }}
                spacing={5}
                px={{ base: 5, md: 7 }}
                pt={{ base: 4, md: 5 }}
                pb={{ base: 5, md: 7 }}
              >
                <Stack spacing={3}>
                  <Text
                    fontSize="10px"
                    fontWeight={700}
                    textTransform="uppercase"
                    letterSpacing="0.34em"
                    color={theme.accent}
                  >
                    {category.name}
                  </Text>
                  <Text
                    as="h1"
                    fontFamily="heading"
                    fontSize={{ base: "3xl", md: "5xl" }}
                    lineHeight={0.95}
                    letterSpacing="0.05em"
                    textTransform="uppercase"
                    color={theme.text}
                    maxW="12ch"
                  >
                    {game.name}
                  </Text>
                </Stack>

                <HStack spacing={3} flexWrap="wrap">
                  <Tag
                    px={3.5}
                    py={1.5}
                    rounded="full"
                    bg={theme.accentSoft}
                    border="1px solid"
                    borderColor="rgba(242, 230, 207, 0.16)"
                    color={theme.text}
                    fontWeight={700}
                  >
                    {category.name}
                  </Tag>
                  <Tag
                    px={3.5}
                    py={1.5}
                    rounded="full"
                    bg="rgba(255, 255, 255, 0.06)"
                    border="1px solid"
                    borderColor="rgba(242, 230, 207, 0.14)"
                    color="accent.cream"
                    fontWeight={700}
                  >
                    {t("InstantPlay")}
                  </Tag>
                  <StarRating size="14px" rating={getLikes()} color={theme.text} />
                </HStack>

                <Text maxW="3xl" lineHeight={1.85} color={theme.muted}>
                  {shortDescription}
                </Text>

                <HStack spacing={3} flexWrap="wrap">
                  <Button
                    bg={theme.accent}
                    color={theme.accent === "#E2D3B5" ? "canvas.900" : "white"}
                    size="lg"
                    minW={{ base: "100%", sm: "260px" }}
                    rounded="full"
                    as="a"
                    rel="noopener noreferrer"
                    href={getTargetHref(locale, `/play/${slug}`)}
                    rightIcon={<FaCirclePlay />}
                    _hover={{
                      transform: "translateY(-2px)",
                      boxShadow: `0 18px 36px ${theme.glow}`,
                    }}
                  >
                    {t("Play")}
                  </Button>
                  <Button
                    as="a"
                    href={getTargetHref(locale, `/category/${category.alias}`)}
                    variant="outline"
                    borderColor="rgba(242, 230, 207, 0.18)"
                    color="accent.cream"
                    _hover={{ bg: "rgba(255, 255, 255, 0.05)" }}
                  >
                    {t("BrowseCategory")}
                  </Button>
                </HStack>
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
              id={`americandogs-detail-recommend-${slug}`}
              className="adsbygoogle"
              data-ad-client={ADSENSE_CLIENT}
              data-ad-slot={ADSENSE_SLOTS.detailRecommend}
              data-ad-format="autorelaxed"
              maxHeight={220}
              style={{ display: "block" }}
            />
          </Box>

          <SectionShell
            title={t("AboutGame")}
            description={t("PitStopNotes")}
            accent={theme.accent}
          >
            <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 4, md: 5 }}>
              <Box
                rounded="26px"
                border="1px solid"
                borderColor="rgba(242, 230, 207, 0.12)"
                bg="rgba(255, 255, 255, 0.04)"
                px={{ base: 4, md: 5 }}
                py={{ base: 4, md: 5 }}
              >
                <Text
                  fontSize="10px"
                  fontWeight={700}
                  textTransform="uppercase"
                  letterSpacing="0.28em"
                  color={theme.accent}
                >
                  {t("AboutGame")}
                </Text>
                <Text mt={3} lineHeight={1.9} color="rgba(242, 230, 207, 0.8)">
                  {description}
                </Text>
              </Box>
              <Box
                rounded="26px"
                border="1px solid"
                borderColor="rgba(242, 230, 207, 0.12)"
                bg="rgba(255, 255, 255, 0.04)"
                px={{ base: 4, md: 5 }}
                py={{ base: 4, md: 5 }}
              >
                <Text
                  fontSize="10px"
                  fontWeight={700}
                  textTransform="uppercase"
                  letterSpacing="0.28em"
                  color={theme.accent}
                >
                  {t("HowToStart")}
                </Text>
                <Text mt={3} lineHeight={1.9} color="rgba(242, 230, 207, 0.8)">
                  {instructions || t("HowToStartFallback")}
                </Text>
              </Box>
            </SimpleGrid>
          </SectionShell>

          <SectionShell
            title={t("MoreFromCategory", { category: category.name })}
            description={t("MoreFromCategoryDescription")}
            accent={theme.accent}
          >
            <SimpleGrid
              columns={{ base: 2, md: 3, lg: 5 }}
              gap={{ base: 3, md: 4 }}
            >
              {typeGames.map((item) => (
                <GameItem
                  key={item.id}
                  data={item}
                  locale={locale}
                  accent={theme.accent}
                />
              ))}
            </SimpleGrid>
          </SectionShell>

          <Info locale={locale} />
        </Stack>
      </Container>
      <Footer locale={locale} />
    </>
  );
}
