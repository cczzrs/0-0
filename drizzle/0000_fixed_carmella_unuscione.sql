CREATE TABLE `messages` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`submission_id` text NOT NULL,
	`message` text NOT NULL,
	`name` text,
	`location` text,
	`avatar` text,
	`avatar_key` text,
	`created_at` text NOT NULL,
	`hidden` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `messages_submission_id_unique` ON `messages` (`submission_id`);--> statement-breakpoint
CREATE INDEX `messages_visibility` ON `messages` (`hidden`,`id`);--> statement-breakpoint
CREATE TABLE `guestbook_rate_limits` (
	`key` text PRIMARY KEY NOT NULL,
	`count` integer NOT NULL,
	`expires_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `guestbook_rate_expiry` ON `guestbook_rate_limits` (`expires_at`);--> statement-breakpoint
CREATE TABLE `project_releases` (
	`project_id` text PRIMARY KEY NOT NULL,
	`deployment_id` text NOT NULL,
	`released_at` text NOT NULL,
	CONSTRAINT "project_releases_project" CHECK("project_releases"."project_id" in ('jkrd7', 'ov9281', 'fabric', 'modelshow'))
);
