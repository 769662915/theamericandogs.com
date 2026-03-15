import { Locale } from '@/i18n/routing';
import { GameCardRecord } from '@/services/data';
import { Grid, GridItem } from '@chakra-ui/react';

import GameItem from '../game-item';

interface Props {
  data: GameCardRecord[];
  spanIndex: number;
  locale: Locale;
  channel?: string;
  accent?: string;
}

export default function GameList({ data, locale, channel, spanIndex, accent }: Props) {
  return (
    <Grid
      templateColumns={{ base: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" }}
      autoRows="1fr"
      gap={{ base: 3, md: 4 }}
    >
      {data?.map((game, index) => {
        const featured = index === spanIndex;
        return (
          <GridItem
            key={index}
            rowSpan={{ base: 1, lg: featured ? 2 : 1 }}
            colSpan={{ base: 1, lg: featured ? 2 : 1 }}
          >
            <GameItem
              data={game}
              locale={locale}
              channel={channel}
              variant={featured ? "featured" : "default"}
              accent={accent}
            />
          </GridItem>
        );
      })}
    </Grid>
  );
}
