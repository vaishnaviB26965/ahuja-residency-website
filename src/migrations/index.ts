import * as migration_20261107_120000_approved_homepage_images from "./20261107_120000_approved_homepage_images";
import * as migration_20260726_050324_initial_payload from './20260726_050324_initial_payload';
import * as migration_20260726_054606_property_foundation from './20260726_054606_property_foundation';
import * as migration_20260814_174407_property_localization from './20260814_174407_property_localization';
import * as migration_20260821_202224_cms_mvp_foundation from './20260821_202224_cms_mvp_foundation';
import * as migration_20260821_212030_property_mvp from './20260821_212030_property_mvp';
import * as migration_20260823_225038_property_related_cards from './20260823_225038_property_related_cards';
import * as migration_20260823_235009_property_homepage_media from './20260823_235009_property_homepage_media';
import * as migration_20260829_084538_property_hero_focal_points from './20260829_084538_property_hero_focal_points';
import * as migration_20260829_195616_add_posts from './20260829_195616_add_posts';
import * as migration_20260829_220704_resource_pages from './20260829_220704_resource_pages';
import * as migration_20260829_222034_resource_page_contact_cta_cleanup from './20260829_222034_resource_page_contact_cta_cleanup';
import * as migration_20260830_015244_venues from './20260830_015244_venues';
import * as migration_20260831_175710_web_stories from './20260831_175710_web_stories';
import * as migration_20260831_191030_web_story_layout from './20260831_191030_web_story_layout';
import * as migration_20260831_195848_web_story_font_weight from './20260831_195848_web_story_font_weight';
import * as migration_20260831_233243_web_story_visual_layers from './20260831_233243_web_story_visual_layers';
import * as migration_20260914_193001_redesign_homepage_image from './20260914_193001_redesign_homepage_image';
import * as migration_20260924_205237_design_editorial_content from './20260924_205237_design_editorial_content';
import * as migration_20261014_050934_upcoming_hotels from './20261014_050934_upcoming_hotels';
import * as migration_20261030_051449_team_members from './20261030_051449_team_members';
import * as migration_20261103_062448_homepage from './20261103_062448_homepage';
import * as migration_20261103_090732_page_editors from './20261103_090732_page_editors';
import * as migration_20261105_013656_property_photo_titles from './20261105_013656_property_photo_titles';

export const migrations = [
  {
    up: migration_20260726_050324_initial_payload.up,
    down: migration_20260726_050324_initial_payload.down,
    name: '20260726_050324_initial_payload',
  },
  {
    up: migration_20260726_054606_property_foundation.up,
    down: migration_20260726_054606_property_foundation.down,
    name: '20260726_054606_property_foundation',
  },
  {
    up: migration_20260814_174407_property_localization.up,
    down: migration_20260814_174407_property_localization.down,
    name: '20260814_174407_property_localization',
  },
  {
    up: migration_20260821_202224_cms_mvp_foundation.up,
    down: migration_20260821_202224_cms_mvp_foundation.down,
    name: '20260821_202224_cms_mvp_foundation',
  },
  {
    up: migration_20260821_212030_property_mvp.up,
    down: migration_20260821_212030_property_mvp.down,
    name: '20260821_212030_property_mvp',
  },
  {
    up: migration_20260823_225038_property_related_cards.up,
    down: migration_20260823_225038_property_related_cards.down,
    name: '20260823_225038_property_related_cards',
  },
  {
    up: migration_20260823_235009_property_homepage_media.up,
    down: migration_20260823_235009_property_homepage_media.down,
    name: '20260823_235009_property_homepage_media',
  },
  {
    up: migration_20260829_084538_property_hero_focal_points.up,
    down: migration_20260829_084538_property_hero_focal_points.down,
    name: '20260829_084538_property_hero_focal_points',
  },
  {
    up: migration_20260829_195616_add_posts.up,
    down: migration_20260829_195616_add_posts.down,
    name: '20260829_195616_add_posts',
  },
  {
    up: migration_20260829_220704_resource_pages.up,
    down: migration_20260829_220704_resource_pages.down,
    name: '20260829_220704_resource_pages',
  },
  {
    up: migration_20260829_222034_resource_page_contact_cta_cleanup.up,
    down: migration_20260829_222034_resource_page_contact_cta_cleanup.down,
    name: '20260829_222034_resource_page_contact_cta_cleanup',
  },
  {
    up: migration_20260830_015244_venues.up,
    down: migration_20260830_015244_venues.down,
    name: '20260830_015244_venues',
  },
  {
    up: migration_20260831_175710_web_stories.up,
    down: migration_20260831_175710_web_stories.down,
    name: '20260831_175710_web_stories',
  },
  {
    up: migration_20260831_191030_web_story_layout.up,
    down: migration_20260831_191030_web_story_layout.down,
    name: '20260831_191030_web_story_layout',
  },
  {
    up: migration_20260831_195848_web_story_font_weight.up,
    down: migration_20260831_195848_web_story_font_weight.down,
    name: '20260831_195848_web_story_font_weight',
  },
  {
    up: migration_20260831_233243_web_story_visual_layers.up,
    down: migration_20260831_233243_web_story_visual_layers.down,
    name: '20260831_233243_web_story_visual_layers',
  },
  {
    up: migration_20260914_193001_redesign_homepage_image.up,
    down: migration_20260914_193001_redesign_homepage_image.down,
    name: '20260914_193001_redesign_homepage_image',
  },
  {
    up: migration_20260924_205237_design_editorial_content.up,
    down: migration_20260924_205237_design_editorial_content.down,
    name: '20260924_205237_design_editorial_content',
  },
  {
    up: migration_20261014_050934_upcoming_hotels.up,
    down: migration_20261014_050934_upcoming_hotels.down,
    name: '20261014_050934_upcoming_hotels',
  },
  {
    up: migration_20261030_051449_team_members.up,
    down: migration_20261030_051449_team_members.down,
    name: '20261030_051449_team_members',
  },
  {
    up: migration_20261103_062448_homepage.up,
    down: migration_20261103_062448_homepage.down,
    name: '20261103_062448_homepage',
  },
  {
    up: migration_20261103_090732_page_editors.up,
    down: migration_20261103_090732_page_editors.down,
    name: '20261103_090732_page_editors',
  },
  {
    up: migration_20261105_013656_property_photo_titles.up,
    down: migration_20261105_013656_property_photo_titles.down,
    name: '20261105_013656_property_photo_titles'
  },
  {
    up: migration_20261107_120000_approved_homepage_images.up,
    down: migration_20261107_120000_approved_homepage_images.down,
    name: '20261107_120000_approved_homepage_images',
  },
];
