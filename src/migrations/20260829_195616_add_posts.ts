import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_posts_blocks_heading_level" AS ENUM('2', '3');
  CREATE TYPE "public"."enum_posts_post_type" AS ENUM('blog', 'news');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_blocks_heading_level" AS ENUM('2', '3');
  CREATE TYPE "public"."enum__posts_v_version_post_type" AS ENUM('blog', 'news');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('en', 'ja');
  CREATE TABLE "posts_blocks_paragraph_content" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "bold" boolean DEFAULT false,
    "italic" boolean DEFAULT false,
    "href" varchar
  );

  CREATE TABLE "posts_blocks_paragraph_content_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "posts_blocks_paragraph" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_heading_content" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "bold" boolean DEFAULT false,
    "italic" boolean DEFAULT false,
    "href" varchar
  );

  CREATE TABLE "posts_blocks_heading_content_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "posts_blocks_heading" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "level" "enum_posts_blocks_heading_level",
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_list_items_content" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "bold" boolean DEFAULT false,
    "italic" boolean DEFAULT false,
    "href" varchar
  );

  CREATE TABLE "posts_blocks_list_items_content_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "posts_blocks_list_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "posts_blocks_list" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "ordered" boolean DEFAULT false,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_table_rows_cells_content" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "bold" boolean DEFAULT false,
    "italic" boolean DEFAULT false,
    "href" varchar
  );

  CREATE TABLE "posts_blocks_table_rows_cells_content_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "posts_blocks_table_rows_cells" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "posts_blocks_table_rows" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "posts_blocks_table" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "block_name" varchar
  );

  CREATE TABLE "posts_tags" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "posts_tags_locales" (
    "label" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "posts" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar,
    "post_type" "enum_posts_post_type",
    "published_at" timestamp(3) with time zone,
    "author" varchar,
    "featured_image_id" integer,
    "import_source_system" varchar,
    "import_source_record_id" varchar,
    "import_source_url" varchar,
    "import_source_hash" varchar,
    "import_source_imported_at" timestamp(3) with time zone,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_posts_status" DEFAULT 'draft'
  );

  CREATE TABLE "posts_locales" (
    "title" varchar,
    "excerpt" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_posts_v_blocks_paragraph_content" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "bold" boolean DEFAULT false,
    "italic" boolean DEFAULT false,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_paragraph_content_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_posts_v_blocks_paragraph" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_heading_content" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "bold" boolean DEFAULT false,
    "italic" boolean DEFAULT false,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_heading_content_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_posts_v_blocks_heading" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "level" "enum__posts_v_blocks_heading_level",
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_list_items_content" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "bold" boolean DEFAULT false,
    "italic" boolean DEFAULT false,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_list_items_content_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_posts_v_blocks_list_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_list" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "ordered" boolean DEFAULT false,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_table_rows_cells_content" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "bold" boolean DEFAULT false,
    "italic" boolean DEFAULT false,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_table_rows_cells_content_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_posts_v_blocks_table_rows_cells" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_table_rows" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_table" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_version_tags" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_version_tags_locales" (
    "label" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_posts_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_slug" varchar,
    "version_post_type" "enum__posts_v_version_post_type",
    "version_published_at" timestamp(3) with time zone,
    "version_author" varchar,
    "version_featured_image_id" integer,
    "version_import_source_system" varchar,
    "version_import_source_record_id" varchar,
    "version_import_source_url" varchar,
    "version_import_source_hash" varchar,
    "version_import_source_imported_at" timestamp(3) with time zone,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__posts_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__posts_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_posts_v_locales" (
    "version_title" varchar,
    "version_excerpt" varchar,
    "version_seo_title" varchar,
    "version_seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "posts_blocks_paragraph_content" ADD CONSTRAINT "posts_blocks_paragraph_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_paragraph"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_paragraph_content_locales" ADD CONSTRAINT "posts_blocks_paragraph_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_paragraph_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_paragraph" ADD CONSTRAINT "posts_blocks_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_heading_content" ADD CONSTRAINT "posts_blocks_heading_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_heading_content_locales" ADD CONSTRAINT "posts_blocks_heading_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_heading_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_heading" ADD CONSTRAINT "posts_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_list_items_content" ADD CONSTRAINT "posts_blocks_list_items_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_list_items_content_locales" ADD CONSTRAINT "posts_blocks_list_items_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_list_items_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_list_items" ADD CONSTRAINT "posts_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_list" ADD CONSTRAINT "posts_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_table_rows_cells_content" ADD CONSTRAINT "posts_blocks_table_rows_cells_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_table_rows_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_table_rows_cells_content_locales" ADD CONSTRAINT "posts_blocks_table_rows_cells_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_table_rows_cells_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_table_rows_cells" ADD CONSTRAINT "posts_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_table_rows" ADD CONSTRAINT "posts_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_table" ADD CONSTRAINT "posts_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_tags" ADD CONSTRAINT "posts_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_tags_locales" ADD CONSTRAINT "posts_tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_paragraph_content" ADD CONSTRAINT "_posts_v_blocks_paragraph_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_paragraph"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_paragraph_content_locales" ADD CONSTRAINT "_posts_v_blocks_paragraph_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_paragraph_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_paragraph" ADD CONSTRAINT "_posts_v_blocks_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_heading_content" ADD CONSTRAINT "_posts_v_blocks_heading_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_heading_content_locales" ADD CONSTRAINT "_posts_v_blocks_heading_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_heading_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_heading" ADD CONSTRAINT "_posts_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_list_items_content" ADD CONSTRAINT "_posts_v_blocks_list_items_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_list_items_content_locales" ADD CONSTRAINT "_posts_v_blocks_list_items_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_list_items_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_list_items" ADD CONSTRAINT "_posts_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_list" ADD CONSTRAINT "_posts_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_table_rows_cells_content" ADD CONSTRAINT "_posts_v_blocks_table_rows_cells_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_table_rows_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_table_rows_cells_content_locales" ADD CONSTRAINT "_posts_v_blocks_table_rows_cells_content_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_table_rows_cells_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_table_rows_cells" ADD CONSTRAINT "_posts_v_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_table_rows" ADD CONSTRAINT "_posts_v_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_table" ADD CONSTRAINT "_posts_v_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_tags" ADD CONSTRAINT "_posts_v_version_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_tags_locales" ADD CONSTRAINT "_posts_v_version_tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_version_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_blocks_paragraph_content_order_idx" ON "posts_blocks_paragraph_content" USING btree ("_order");
  CREATE INDEX "posts_blocks_paragraph_content_parent_id_idx" ON "posts_blocks_paragraph_content" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_paragraph_content_locales_locale_parent_id_uniq" ON "posts_blocks_paragraph_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_paragraph_order_idx" ON "posts_blocks_paragraph" USING btree ("_order");
  CREATE INDEX "posts_blocks_paragraph_parent_id_idx" ON "posts_blocks_paragraph" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_paragraph_path_idx" ON "posts_blocks_paragraph" USING btree ("_path");
  CREATE INDEX "posts_blocks_heading_content_order_idx" ON "posts_blocks_heading_content" USING btree ("_order");
  CREATE INDEX "posts_blocks_heading_content_parent_id_idx" ON "posts_blocks_heading_content" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_heading_content_locales_locale_parent_id_unique" ON "posts_blocks_heading_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_heading_order_idx" ON "posts_blocks_heading" USING btree ("_order");
  CREATE INDEX "posts_blocks_heading_parent_id_idx" ON "posts_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_heading_path_idx" ON "posts_blocks_heading" USING btree ("_path");
  CREATE INDEX "posts_blocks_list_items_content_order_idx" ON "posts_blocks_list_items_content" USING btree ("_order");
  CREATE INDEX "posts_blocks_list_items_content_parent_id_idx" ON "posts_blocks_list_items_content" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_list_items_content_locales_locale_parent_id_uni" ON "posts_blocks_list_items_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_list_items_order_idx" ON "posts_blocks_list_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_list_items_parent_id_idx" ON "posts_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_list_order_idx" ON "posts_blocks_list" USING btree ("_order");
  CREATE INDEX "posts_blocks_list_parent_id_idx" ON "posts_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_list_path_idx" ON "posts_blocks_list" USING btree ("_path");
  CREATE INDEX "posts_blocks_table_rows_cells_content_order_idx" ON "posts_blocks_table_rows_cells_content" USING btree ("_order");
  CREATE INDEX "posts_blocks_table_rows_cells_content_parent_id_idx" ON "posts_blocks_table_rows_cells_content" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_table_rows_cells_content_locales_locale_parent_" ON "posts_blocks_table_rows_cells_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_table_rows_cells_order_idx" ON "posts_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "posts_blocks_table_rows_cells_parent_id_idx" ON "posts_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_table_rows_order_idx" ON "posts_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "posts_blocks_table_rows_parent_id_idx" ON "posts_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_table_order_idx" ON "posts_blocks_table" USING btree ("_order");
  CREATE INDEX "posts_blocks_table_parent_id_idx" ON "posts_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_table_path_idx" ON "posts_blocks_table" USING btree ("_path");
  CREATE INDEX "posts_tags_order_idx" ON "posts_tags" USING btree ("_order");
  CREATE INDEX "posts_tags_parent_id_idx" ON "posts_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_tags_locales_locale_parent_id_unique" ON "posts_tags_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_featured_image_idx" ON "posts" USING btree ("featured_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_paragraph_content_order_idx" ON "_posts_v_blocks_paragraph_content" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_paragraph_content_parent_id_idx" ON "_posts_v_blocks_paragraph_content" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_paragraph_content_locales_locale_parent_id_u" ON "_posts_v_blocks_paragraph_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_paragraph_order_idx" ON "_posts_v_blocks_paragraph" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_paragraph_parent_id_idx" ON "_posts_v_blocks_paragraph" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_paragraph_path_idx" ON "_posts_v_blocks_paragraph" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_heading_content_order_idx" ON "_posts_v_blocks_heading_content" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_heading_content_parent_id_idx" ON "_posts_v_blocks_heading_content" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_heading_content_locales_locale_parent_id_uni" ON "_posts_v_blocks_heading_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_heading_order_idx" ON "_posts_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_heading_parent_id_idx" ON "_posts_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_heading_path_idx" ON "_posts_v_blocks_heading" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_list_items_content_order_idx" ON "_posts_v_blocks_list_items_content" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_list_items_content_parent_id_idx" ON "_posts_v_blocks_list_items_content" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_list_items_content_locales_locale_parent_id_" ON "_posts_v_blocks_list_items_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_list_items_order_idx" ON "_posts_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_list_items_parent_id_idx" ON "_posts_v_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_list_order_idx" ON "_posts_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_list_parent_id_idx" ON "_posts_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_list_path_idx" ON "_posts_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_table_rows_cells_content_order_idx" ON "_posts_v_blocks_table_rows_cells_content" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_table_rows_cells_content_parent_id_idx" ON "_posts_v_blocks_table_rows_cells_content" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_table_rows_cells_content_locales_locale_pare" ON "_posts_v_blocks_table_rows_cells_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_table_rows_cells_order_idx" ON "_posts_v_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_table_rows_cells_parent_id_idx" ON "_posts_v_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_table_rows_order_idx" ON "_posts_v_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_table_rows_parent_id_idx" ON "_posts_v_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_table_order_idx" ON "_posts_v_blocks_table" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_table_parent_id_idx" ON "_posts_v_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_table_path_idx" ON "_posts_v_blocks_table" USING btree ("_path");
  CREATE INDEX "_posts_v_version_tags_order_idx" ON "_posts_v_version_tags" USING btree ("_order");
  CREATE INDEX "_posts_v_version_tags_parent_id_idx" ON "_posts_v_version_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_version_tags_locales_locale_parent_id_unique" ON "_posts_v_version_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_featured_image_idx" ON "_posts_v" USING btree ("version_featured_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "posts" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_posts_v" LIMIT 1) THEN
      RAISE EXCEPTION 'Post rollback would discard published or draft Blog and News content or versions; use a reviewed corrective migration or restore instead';
    END IF;
  END $$;
  ALTER TABLE "posts_blocks_paragraph_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_paragraph_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_paragraph" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_heading_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_heading_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_list_items_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_list_items_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_table_rows_cells_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_table_rows_cells_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_table_rows_cells" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_table_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_paragraph_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_paragraph_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_paragraph" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_heading_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_heading_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_list_items_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_list_items_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_table_rows_cells_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_table_rows_cells_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_table_rows_cells" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_table_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_version_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_version_tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "posts_blocks_paragraph_content" CASCADE;
  DROP TABLE "posts_blocks_paragraph_content_locales" CASCADE;
  DROP TABLE "posts_blocks_paragraph" CASCADE;
  DROP TABLE "posts_blocks_heading_content" CASCADE;
  DROP TABLE "posts_blocks_heading_content_locales" CASCADE;
  DROP TABLE "posts_blocks_heading" CASCADE;
  DROP TABLE "posts_blocks_list_items_content" CASCADE;
  DROP TABLE "posts_blocks_list_items_content_locales" CASCADE;
  DROP TABLE "posts_blocks_list_items" CASCADE;
  DROP TABLE "posts_blocks_list" CASCADE;
  DROP TABLE "posts_blocks_table_rows_cells_content" CASCADE;
  DROP TABLE "posts_blocks_table_rows_cells_content_locales" CASCADE;
  DROP TABLE "posts_blocks_table_rows_cells" CASCADE;
  DROP TABLE "posts_blocks_table_rows" CASCADE;
  DROP TABLE "posts_blocks_table" CASCADE;
  DROP TABLE "posts_tags" CASCADE;
  DROP TABLE "posts_tags_locales" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_paragraph_content" CASCADE;
  DROP TABLE "_posts_v_blocks_paragraph_content_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_paragraph" CASCADE;
  DROP TABLE "_posts_v_blocks_heading_content" CASCADE;
  DROP TABLE "_posts_v_blocks_heading_content_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_heading" CASCADE;
  DROP TABLE "_posts_v_blocks_list_items_content" CASCADE;
  DROP TABLE "_posts_v_blocks_list_items_content_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_list_items" CASCADE;
  DROP TABLE "_posts_v_blocks_list" CASCADE;
  DROP TABLE "_posts_v_blocks_table_rows_cells_content" CASCADE;
  DROP TABLE "_posts_v_blocks_table_rows_cells_content_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_table_rows_cells" CASCADE;
  DROP TABLE "_posts_v_blocks_table_rows" CASCADE;
  DROP TABLE "_posts_v_blocks_table" CASCADE;
  DROP TABLE "_posts_v_version_tags" CASCADE;
  DROP TABLE "_posts_v_version_tags_locales" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_posts_fk";

  DROP INDEX "payload_locked_documents_rels_posts_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "posts_id";
  DROP TYPE "public"."enum_posts_blocks_heading_level";
  DROP TYPE "public"."enum_posts_post_type";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_blocks_heading_level";
  DROP TYPE "public"."enum__posts_v_version_post_type";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";`)
}
