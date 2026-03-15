import { Locale } from "@/i18n/routing";
import { GameCardRecord } from "@/services/data";
import { getTargetHref } from "@/utils";
import { AspectRatio, Box, Heading, LinkBox, LinkOverlay } from "@chakra-ui/react";
import Image from "next/image";

const GameItem = ({
  data,
  locale,
  channel,
  variant = "default",
  accent = "#D85D3F",
}: {
  data: GameCardRecord;
  locale: Locale;
  channel?: string;
  variant?: "default" | "featured";
  accent?: string;
}) => {
  if (!data) {
    return null;
  }

  const featured = variant === "featured";

  return (
    <LinkBox
      role="group"
      h="full"
      rounded={{ base: "24px", md: "28px" }}
      overflow="hidden"
      position="relative"
      border="1px solid"
      borderColor={featured ? `${accent}66` : "rgba(242, 230, 207, 0.12)"}
      bg="rgba(13, 25, 40, 0.92)"
      boxShadow={
        featured
          ? `0 0 0 1px ${accent} inset, 0 18px 40px rgba(0, 0, 0, 0.24)`
          : "0 16px 34px rgba(0, 0, 0, 0.16)"
      }
      _hover={{
        transform: "translateY(-3px)",
        borderColor: `${accent}88`,
        boxShadow: `0 0 0 1px ${accent} inset, 0 24px 44px rgba(0, 0, 0, 0.28)`,
      }}
      transition="all .22s ease"
    >
      <AspectRatio ratio={featured ? 1.08 : 1} bg="canvas.800">
        <Image
          alt={data.name}
          width={420}
          height={420}
          src={data.image}
          priority={false}
          style={{ objectFit: "cover" }}
        />
      </AspectRatio>
      <Box
        position="absolute"
        inset={0}
        bgGradient={
          featured
            ? "linear(to-t, rgba(7, 18, 29, 0.96), rgba(7, 18, 29, 0.18) 42%, transparent)"
            : "linear(to-t, rgba(7, 18, 29, 0.96), rgba(7, 18, 29, 0.06) 48%, transparent)"
        }
      />
      <Box
        position="absolute"
        top={3}
        left={3}
        h="5px"
        w={featured ? "56px" : "42px"}
        rounded="full"
        bg={accent}
        boxShadow={`0 0 0 1px rgba(255,255,255,0.08), 0 0 18px ${accent}`}
      />
      <LinkOverlay
        href={getTargetHref(locale, `/detail/${data.id}`, channel)}
        display="block"
        h="full"
      >
        <Box position="absolute" left={0} right={0} bottom={0} zIndex={2} px={{ base: 3, md: 4 }} py={{ base: 3, md: 4 }}>
          <Heading
            width="full"
            noOfLines={featured ? 2 : 1}
            as="h5"
            lineHeight={featured ? 1.15 : 1.3}
            fontSize={featured ? { base: "md", md: "lg" } : { base: "sm", md: "sm" }}
            color="accent.cream"
            textShadow="0 8px 18px rgba(0, 0, 0, 0.52)"
          >
            {data.name}
          </Heading>
        </Box>
      </LinkOverlay>
    </LinkBox>
  );
};

export default GameItem;
