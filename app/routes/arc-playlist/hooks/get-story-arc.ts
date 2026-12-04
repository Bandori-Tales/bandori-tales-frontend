import { itemStorage } from '@/lib/storage';
import { validateDataBySchema } from '@/lib/utils';

import { LOCAL_STORAGE_KEY } from '@/constants';
import { type StoryArcFilter, StoryArcFilterSchema } from '@/schemas/models/story-arc';

export function getStoryArcFilter() {
  const _storyArcFilter = validateDataBySchema(
    itemStorage.local.get<StoryArcFilter>(LOCAL_STORAGE_KEY.STORY_ARC.STORY_ARC_FILTER),
    StoryArcFilterSchema
  );
}
