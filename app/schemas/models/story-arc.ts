import * as v from 'valibot';

import { SearchOperationSchema, SortOperationSchema, StoryTagSchema } from './story-tracker';

export const StoryArcTypeMap = {
  ARC: 'Story Arc',
  PLAYLIST: 'Playlist',
};

export const StoryArcType = {
  ARC: 'ARC',
  PLAYLIST: 'PLAYLIST',
} as const;

export const StoryArcTypeSchema = v.enum(StoryArcType);

export const CompletionStatusMap = {
  ONGOING: 'On Going',
  COMPLETED: 'Completed',
};

export const CompletionStatus = {
  ONGOING: 'ONGOING',
  COMPLETED: 'COMPLETED',
} as const;

export const CompletionStatusSchema = v.enum(CompletionStatus);

const StoryArcItemStorySchema = v.object({
  id: v.number(),
  name: v.string(),
  anime_name: v.nullable(v.string()),
  story_banner_img: v.nullable(v.string()),
  anime_banner_img: v.nullable(v.string()),
  story_tag: StoryTagSchema,
});

const StoryArcItemSchema = v.object({
  id: v.number(),
  comment: v.nullable(v.string()),
  story: StoryArcItemStorySchema,
});

const StoryArcBaseSchema = v.object({
  id: v.number(),
  name: v.string(),
  playlist_type: StoryArcTypeSchema,
  catchphrase: v.string(),
  description: v.string(),
  custom_band_name: v.nullable(v.string()),
  status: CompletionStatusSchema,
  bands: v.array(v.number()),
  special_effect: v.string(),
  cover_img: v.string(),
  theme_color_1: v.nullable(v.string()),
  theme_color_2: v.nullable(v.string()),
  theme_color_3: v.nullable(v.string()),
});

export const StoryArcListObjectSchema = v.object({
  ...StoryArcBaseSchema.entries,
  playlist_items: v.array(v.number()),
});

export const StoryArcListSchema = v.array(StoryArcListObjectSchema);

export const StoryArcDetailSchema = v.object({
  ...StoryArcBaseSchema.entries,
  playlist_items: v.array(StoryArcItemSchema),
  background_img: v.nullable(v.string()),
  gallery_imgs: v.nullable(v.array(v.string())),
  date_completed: v.string(),
  created_at: v.string(),
  updated_at: v.string(),
});

export const StoryArcFilterSchema = v.object({
  search: v.pipe(
    v.string(),
    v.trim(),
    v.maxLength(100, 'Searched item must be less than 100 characters, including whitespaces.')
  ),
  band_ids: v.array(v.pipe(v.number(), v.minValue(1), v.maxValue(99))),
  band_operation: SearchOperationSchema,
  status: v.array(v.pipe(CompletionStatusSchema)),
  order_by: v.pipe(v.string(), v.trim(), v.maxLength(20)),
  order_type: SortOperationSchema,
});

export type IStoryArcType = v.InferInput<typeof StoryArcTypeSchema>;
export type ICompletionStatus = v.InferInput<typeof CompletionStatusSchema>;

export type StoryArcListObject = v.InferInput<typeof StoryArcListObjectSchema>;
export type StoryArcDetail = v.InferInput<typeof StoryArcDetailSchema>;
export type StoryArcFilter = v.InferInput<typeof StoryArcFilterSchema>;
