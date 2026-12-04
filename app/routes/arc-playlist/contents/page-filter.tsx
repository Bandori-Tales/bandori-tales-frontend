import type { IStoryArcType } from '@/schemas/models/story-arc';

type StoryArcPageFilterProps = {
  type: IStoryArcType;
  isMobile: boolean;
};

export function StoryArcPageFilter({}: StoryArcPageFilterProps) {}
