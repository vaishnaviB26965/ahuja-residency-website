import * as migration_20260726_050324_initial_payload from './20260726_050324_initial_payload';
import * as migration_20260726_054606_property_foundation from './20260726_054606_property_foundation';
import * as migration_20260814_174407_property_localization from './20260814_174407_property_localization';
import * as migration_20260821_202224_cms_mvp_foundation from './20260821_202224_cms_mvp_foundation';
import * as migration_20260821_212030_property_mvp from './20260821_212030_property_mvp';
import * as migration_20260823_225038_property_related_cards from './20260823_225038_property_related_cards';
import * as migration_20260823_235009_property_homepage_media from './20260823_235009_property_homepage_media';
import * as migration_20260829_084538_property_hero_focal_points from './20260829_084538_property_hero_focal_points';
import * as migration_20260829_195616_add_posts from './20260829_195616_add_posts';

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
    name: '20260829_195616_add_posts'
  },
];
