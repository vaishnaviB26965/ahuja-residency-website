import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_team_members_section" AS ENUM('board', 'leadership');
  CREATE TYPE "public"."enum_team_members_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__team_members_v_version_section" AS ENUM('board', 'leadership');
  CREATE TYPE "public"."enum__team_members_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__team_members_v_published_locale" AS ENUM('en', 'ja');
  CREATE TABLE "team_members_blocks_paragraph" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "block_name" varchar
  );

  CREATE TABLE "team_members_blocks_paragraph_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "team_members_blocks_list_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "team_members_blocks_list_items_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "team_members_blocks_list" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "block_name" varchar
  );

  CREATE TABLE "team_members" (
    "id" serial PRIMARY KEY NOT NULL,
    "portrait_id" integer,
    "linkedin" varchar,
    "section" "enum_team_members_section" DEFAULT 'leadership',
    "sort_order" numeric DEFAULT 100,
    "show_on_partner" boolean DEFAULT false,
    "import_source_system" varchar,
    "import_source_record_id" varchar,
    "import_source_url" varchar,
    "import_source_hash" varchar,
    "import_source_imported_at" timestamp(3) with time zone,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_team_members_status" DEFAULT 'draft'
  );

  CREATE TABLE "team_members_locales" (
    "name" varchar,
    "role" varchar,
    "biography" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_team_members_v_blocks_paragraph" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_team_members_v_blocks_paragraph_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_team_members_v_blocks_list_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_team_members_v_blocks_list_items_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_team_members_v_blocks_list" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_team_members_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_portrait_id" integer,
    "version_linkedin" varchar,
    "version_section" "enum__team_members_v_version_section" DEFAULT 'leadership',
    "version_sort_order" numeric DEFAULT 100,
    "version_show_on_partner" boolean DEFAULT false,
    "version_import_source_system" varchar,
    "version_import_source_record_id" varchar,
    "version_import_source_url" varchar,
    "version_import_source_hash" varchar,
    "version_import_source_imported_at" timestamp(3) with time zone,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__team_members_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__team_members_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_team_members_v_locales" (
    "version_name" varchar,
    "version_role" varchar,
    "version_biography" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "team_members_id" integer;
  ALTER TABLE "team_members_blocks_paragraph" ADD CONSTRAINT "team_members_blocks_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_blocks_paragraph_locales" ADD CONSTRAINT "team_members_blocks_paragraph_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members_blocks_paragraph"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_blocks_list_items" ADD CONSTRAINT "team_members_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_blocks_list_items_locales" ADD CONSTRAINT "team_members_blocks_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_blocks_list" ADD CONSTRAINT "team_members_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members_locales" ADD CONSTRAINT "team_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_paragraph" ADD CONSTRAINT "_team_members_v_blocks_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_paragraph_locales" ADD CONSTRAINT "_team_members_v_blocks_paragraph_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v_blocks_paragraph"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_list_items" ADD CONSTRAINT "_team_members_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_list_items_locales" ADD CONSTRAINT "_team_members_v_blocks_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_list" ADD CONSTRAINT "_team_members_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_parent_id_team_members_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_version_portrait_id_media_id_fk" FOREIGN KEY ("version_portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v_locales" ADD CONSTRAINT "_team_members_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "team_members_blocks_paragraph_order_idx" ON "team_members_blocks_paragraph" USING btree ("_order");
  CREATE INDEX "team_members_blocks_paragraph_parent_id_idx" ON "team_members_blocks_paragraph" USING btree ("_parent_id");
  CREATE INDEX "team_members_blocks_paragraph_path_idx" ON "team_members_blocks_paragraph" USING btree ("_path");
  CREATE UNIQUE INDEX "team_members_blocks_paragraph_locales_locale_parent_id_uniqu" ON "team_members_blocks_paragraph_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "team_members_blocks_list_items_order_idx" ON "team_members_blocks_list_items" USING btree ("_order");
  CREATE INDEX "team_members_blocks_list_items_parent_id_idx" ON "team_members_blocks_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "team_members_blocks_list_items_locales_locale_parent_id_uniq" ON "team_members_blocks_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "team_members_blocks_list_order_idx" ON "team_members_blocks_list" USING btree ("_order");
  CREATE INDEX "team_members_blocks_list_parent_id_idx" ON "team_members_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "team_members_blocks_list_path_idx" ON "team_members_blocks_list" USING btree ("_path");
  CREATE INDEX "team_members_portrait_idx" ON "team_members" USING btree ("portrait_id");
  CREATE INDEX "team_members_updated_at_idx" ON "team_members" USING btree ("updated_at");
  CREATE INDEX "team_members_created_at_idx" ON "team_members" USING btree ("created_at");
  CREATE INDEX "team_members__status_idx" ON "team_members" USING btree ("_status");
  CREATE UNIQUE INDEX "team_members_locales_locale_parent_id_unique" ON "team_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_team_members_v_blocks_paragraph_order_idx" ON "_team_members_v_blocks_paragraph" USING btree ("_order");
  CREATE INDEX "_team_members_v_blocks_paragraph_parent_id_idx" ON "_team_members_v_blocks_paragraph" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_blocks_paragraph_path_idx" ON "_team_members_v_blocks_paragraph" USING btree ("_path");
  CREATE UNIQUE INDEX "_team_members_v_blocks_paragraph_locales_locale_parent_id_un" ON "_team_members_v_blocks_paragraph_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_team_members_v_blocks_list_items_order_idx" ON "_team_members_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_team_members_v_blocks_list_items_parent_id_idx" ON "_team_members_v_blocks_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_team_members_v_blocks_list_items_locales_locale_parent_id_u" ON "_team_members_v_blocks_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_team_members_v_blocks_list_order_idx" ON "_team_members_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_team_members_v_blocks_list_parent_id_idx" ON "_team_members_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_blocks_list_path_idx" ON "_team_members_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_team_members_v_parent_idx" ON "_team_members_v" USING btree ("parent_id");
  CREATE INDEX "_team_members_v_version_version_portrait_idx" ON "_team_members_v" USING btree ("version_portrait_id");
  CREATE INDEX "_team_members_v_version_version_updated_at_idx" ON "_team_members_v" USING btree ("version_updated_at");
  CREATE INDEX "_team_members_v_version_version_created_at_idx" ON "_team_members_v" USING btree ("version_created_at");
  CREATE INDEX "_team_members_v_version_version__status_idx" ON "_team_members_v" USING btree ("version__status");
  CREATE INDEX "_team_members_v_created_at_idx" ON "_team_members_v" USING btree ("created_at");
  CREATE INDEX "_team_members_v_updated_at_idx" ON "_team_members_v" USING btree ("updated_at");
  CREATE INDEX "_team_members_v_snapshot_idx" ON "_team_members_v" USING btree ("snapshot");
  CREATE INDEX "_team_members_v_published_locale_idx" ON "_team_members_v" USING btree ("published_locale");
  CREATE INDEX "_team_members_v_latest_idx" ON "_team_members_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_team_members_v_locales_locale_parent_id_unique" ON "_team_members_v_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_members_fk" FOREIGN KEY ("team_members_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_team_members_id_idx" ON "payload_locked_documents_rels" USING btree ("team_members_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_team_members_fk";
  DROP INDEX "payload_locked_documents_rels_team_members_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "team_members_id";
  ALTER TABLE "team_members_blocks_paragraph" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members_blocks_paragraph_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members_blocks_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members_blocks_list_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members_blocks_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_members_v_blocks_paragraph" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_members_v_blocks_paragraph_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_members_v_blocks_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_members_v_blocks_list_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_members_v_blocks_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_members_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_members_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "team_members_blocks_paragraph" CASCADE;
  DROP TABLE "team_members_blocks_paragraph_locales" CASCADE;
  DROP TABLE "team_members_blocks_list_items" CASCADE;
  DROP TABLE "team_members_blocks_list_items_locales" CASCADE;
  DROP TABLE "team_members_blocks_list" CASCADE;
  DROP TABLE "team_members" CASCADE;
  DROP TABLE "team_members_locales" CASCADE;
  DROP TABLE "_team_members_v_blocks_paragraph" CASCADE;
  DROP TABLE "_team_members_v_blocks_paragraph_locales" CASCADE;
  DROP TABLE "_team_members_v_blocks_list_items" CASCADE;
  DROP TABLE "_team_members_v_blocks_list_items_locales" CASCADE;
  DROP TABLE "_team_members_v_blocks_list" CASCADE;
  DROP TABLE "_team_members_v" CASCADE;
  DROP TABLE "_team_members_v_locales" CASCADE;

  DROP TYPE "public"."enum_team_members_section";
  DROP TYPE "public"."enum_team_members_status";
  DROP TYPE "public"."enum__team_members_v_version_section";
  DROP TYPE "public"."enum__team_members_v_version_status";
  DROP TYPE "public"."enum__team_members_v_published_locale";`)
}
