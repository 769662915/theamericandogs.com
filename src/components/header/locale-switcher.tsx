"use client";

import { useLocale } from "next-intl";
import { GrLanguage } from "react-icons/gr";
import { Button, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import { useSearchParams } from "next/navigation";

import { LOCALE_OPTIONS } from "@/configs";
import { Locale, usePathname, useRouter } from "@/i18n/routing";

const LocaleSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentLocale =
    LOCALE_OPTIONS.find((item) => item.value === locale)?.label ?? locale;

  const onChange = (nextLocale: Locale) => {
    const search = searchParams.toString();
    const href = search ? `${pathname}?${search}` : pathname;
    router.replace(href, { locale: nextLocale });
  };
  return (
    <Menu placement="bottom-end">
      <MenuButton
        as={Button}
        aria-label="Options"
        leftIcon={<GrLanguage color="#D7AD5B" size="16px" />}
        size="sm"
        h="44px"
        px={4}
        minW="138px"
        border="1px solid"
        borderColor="rgba(242, 230, 207, 0.18)"
        bg="rgba(16, 34, 52, 0.9)"
        color="accent.cream"
        boxShadow="0 0 0 1px rgba(216, 93, 63, 0.08) inset, 0 12px 30px rgba(0, 0, 0, 0.2)"
        backdropFilter="blur(16px)"
        fontSize="sm"
        fontWeight={700}
        iconSpacing={3}
        _hover={{
          bg: "rgba(18, 39, 60, 0.98)",
          borderColor: "rgba(216, 93, 63, 0.4)",
          transform: "translateY(-1px)",
          boxShadow: "0 0 0 1px rgba(216, 93, 63, 0.14) inset, 0 20px 38px rgba(0, 0, 0, 0.26)",
        }}
        _expanded={{
          bg: "rgba(18, 39, 60, 0.98)",
          borderColor: "rgba(216, 93, 63, 0.4)",
          color: "accent.cream",
          boxShadow: "0 0 0 1px rgba(216, 93, 63, 0.18) inset, 0 22px 42px rgba(0, 0, 0, 0.28)",
        }}
        _active={{
          bg: "rgba(18, 39, 60, 0.98)",
        }}
      >
        {currentLocale}
      </MenuButton>
      <MenuList
        minW="176px"
        border="1px solid"
        borderColor="rgba(242, 230, 207, 0.16)"
        bg="rgba(9, 20, 33, 0.98)"
        backdropFilter="blur(18px)"
        p={2}
      >
        {LOCALE_OPTIONS.map(({ value, label }) => (
          <MenuItem
            isDisabled={locale === value}
            key={value}
            value={value}
            color="accent.cream"
            bg={locale === value ? "rgba(216, 93, 63, 0.12)" : "transparent"}
            fontWeight={locale === value ? 700 : 600}
            borderRadius="16px"
            px={4}
            py={3}
            mb={1}
            _hover={{
              bg: "rgba(216, 93, 63, 0.12)",
              color: "accent.cream",
            }}
            _focus={{
              bg: "rgba(216, 93, 63, 0.12)",
              color: "accent.cream",
            }}
            _disabled={{
              opacity: 1,
              color: "rgba(242, 230, 207, 0.56)",
              cursor: "default",
            }}
            onClick={() => {
              onChange(value);
            }}
          >
            {label}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};
export default LocaleSwitcher;
