import TitleSection from '@/components/sections/title.section';

import type { IStoryArcType } from '@/schemas/models/story-arc';

const ArcPlaylistTitleContent: Record<
  IStoryArcType,
  {
    title: string;
    description: string;
  }
> = {
  ARC: {
    title: 'Story Arc',
    description: 'Story list that contains lore progression of the bands or characters',
  },
  PLAYLIST: {
    title: 'Playlist',
    description: 'Story list that recommended to read, in no particular order',
  },
};

export function ArcPlaylistTitle({ type }: { type: IStoryArcType }) {
  return (
    <TitleSection
      title={ArcPlaylistTitleContent[type].title}
      description={ArcPlaylistTitleContent[type].description}
    />
  );
}
