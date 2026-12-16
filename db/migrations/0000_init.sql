CREATE TABLE `clue_states` (
	`clue` text NOT NULL,
	`state` text NOT NULL,
	`typical` integer NOT NULL,
	PRIMARY KEY(`clue`, `state`),
	FOREIGN KEY (`clue`) REFERENCES `clues`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`state`) REFERENCES `states`(`code`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `clue_texts` (
	`clue` text NOT NULL,
	`locale` text NOT NULL,
	`title` text NOT NULL,
	`detail` text NOT NULL,
	PRIMARY KEY(`clue`, `locale`),
	FOREIGN KEY (`clue`) REFERENCES `clues`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `clues` (
	`id` text PRIMARY KEY NOT NULL,
	`position` integer NOT NULL,
	`group` text NOT NULL,
	`sketch` text,
	CONSTRAINT "clues_group" CHECK("clues"."group" in ('nature', 'road', 'signs', 'buildings', 'plates', 'stores'))
);
--> statement-breakpoint
CREATE TABLE `history_texts` (
	`year` integer NOT NULL,
	`locale` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`year`, `locale`)
);
--> statement-breakpoint
CREATE TABLE `holiday_texts` (
	`holiday` text NOT NULL,
	`locale` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`holiday`, `locale`),
	FOREIGN KEY (`holiday`) REFERENCES `holidays`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `holidays` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`month` integer NOT NULL,
	`day` integer,
	`weekday` integer,
	`nth` integer,
	CONSTRAINT "holidays_rule" CHECK(("holidays"."day" is not null and "holidays"."weekday" is null and "holidays"."nth" is null) or ("holidays"."day" is null and "holidays"."weekday" is not null and "holidays"."nth" is not null))
);
--> statement-breakpoint
CREATE TABLE `lookalike_state_texts` (
	`lookalike` text NOT NULL,
	`state` text NOT NULL,
	`locale` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`lookalike`, `state`, `locale`),
	FOREIGN KEY (`lookalike`,`state`) REFERENCES `lookalike_states`(`lookalike`,`state`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `lookalike_states` (
	`lookalike` text NOT NULL,
	`state` text NOT NULL,
	`position` integer NOT NULL,
	PRIMARY KEY(`lookalike`, `state`),
	FOREIGN KEY (`lookalike`) REFERENCES `lookalikes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`state`) REFERENCES `states`(`code`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `lookalike_texts` (
	`lookalike` text NOT NULL,
	`locale` text NOT NULL,
	`title` text NOT NULL,
	`tip` text NOT NULL,
	PRIMARY KEY(`lookalike`, `locale`),
	FOREIGN KEY (`lookalike`) REFERENCES `lookalikes`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `lookalikes` (
	`id` text PRIMARY KEY NOT NULL,
	`position` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `mixup_texts` (
	`position` integer NOT NULL,
	`locale` text NOT NULL,
	`a` text NOT NULL,
	`b` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`position`, `locale`)
);
--> statement-breakpoint
CREATE TABLE `note_texts` (
	`topic` text NOT NULL,
	`position` integer NOT NULL,
	`locale` text NOT NULL,
	`title` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`topic`, `position`, `locale`),
	CONSTRAINT "note_texts_topic" CHECK("note_texts"."topic" in ('flag', 'nature', 'daily', 'street-order'))
);
--> statement-breakpoint
CREATE TABLE `photo_texts` (
	`state` text NOT NULL,
	`locale` text NOT NULL,
	`caption` text NOT NULL,
	PRIMARY KEY(`state`, `locale`),
	FOREIGN KEY (`state`) REFERENCES `photos`(`state`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `photos` (
	`state` text PRIMARY KEY NOT NULL,
	`author` text NOT NULL,
	`license` text NOT NULL,
	`page` text NOT NULL,
	FOREIGN KEY (`state`) REFERENCES `states`(`code`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `question_texts` (
	`position` integer NOT NULL,
	`locale` text NOT NULL,
	`question` text NOT NULL,
	`answer` text NOT NULL,
	`wrong` text NOT NULL,
	`note` text NOT NULL,
	PRIMARY KEY(`position`, `locale`)
);
--> statement-breakpoint
CREATE TABLE `sight_texts` (
	`sight` text NOT NULL,
	`locale` text NOT NULL,
	`name` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`sight`, `locale`),
	FOREIGN KEY (`sight`) REFERENCES `sights`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `sights` (
	`id` text PRIMARY KEY NOT NULL,
	`position` integer NOT NULL,
	`state` text,
	`lon` real NOT NULL,
	`lat` real NOT NULL,
	FOREIGN KEY (`state`) REFERENCES `states`(`code`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `state_texts` (
	`state` text NOT NULL,
	`locale` text NOT NULL,
	`name` text NOT NULL,
	`nickname` text NOT NULL,
	`fact` text NOT NULL,
	`hook` text NOT NULL,
	`landscape` text NOT NULL,
	`marker` text NOT NULL,
	`plate` text NOT NULL,
	PRIMARY KEY(`state`, `locale`),
	FOREIGN KEY (`state`) REFERENCES `states`(`code`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `states` (
	`code` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`capital` text NOT NULL,
	`largest_city` text NOT NULL,
	`nickname` text NOT NULL,
	`population` integer NOT NULL,
	`area_km2` integer NOT NULL,
	`electoral_votes` integer NOT NULL,
	`admitted_year` integer NOT NULL,
	`admitted_order` integer NOT NULL,
	`region` text NOT NULL,
	`time_zone` text NOT NULL,
	`split_time_zone` integer NOT NULL,
	`capital_lon` real NOT NULL,
	`capital_lat` real NOT NULL,
	`front_plate` integer NOT NULL,
	CONSTRAINT "states_region" CHECK("states"."region" in ('west', 'midwest', 'south', 'northeast')),
	CONSTRAINT "states_time_zone" CHECK("states"."time_zone" in ('eastern', 'central', 'mountain', 'arizona', 'pacific', 'alaska', 'hawaii'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `states_name_unique` ON `states` (`name`);--> statement-breakpoint
CREATE UNIQUE INDEX `states_slug_unique` ON `states` (`slug`);--> statement-breakpoint
CREATE UNIQUE INDEX `states_admittedOrder_unique` ON `states` (`admitted_order`);--> statement-breakpoint
CREATE TABLE `stop_states` (
	`state` text PRIMARY KEY NOT NULL,
	`stop` text NOT NULL,
	`position` integer NOT NULL,
	FOREIGN KEY (`state`) REFERENCES `states`(`code`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`stop`) REFERENCES `stops`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `stop_texts` (
	`stop` text NOT NULL,
	`locale` text NOT NULL,
	`name` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`stop`, `locale`),
	FOREIGN KEY (`stop`) REFERENCES `stops`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `stops` (
	`id` text PRIMARY KEY NOT NULL,
	`position` integer NOT NULL
);
