CREATE TABLE `clue_places` (
	`clue` text NOT NULL,
	`place` text NOT NULL,
	`typical` integer NOT NULL,
	PRIMARY KEY(`clue`, `place`),
	FOREIGN KEY (`clue`) REFERENCES `clues`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`place`) REFERENCES `places`(`id`) ON UPDATE no action ON DELETE no action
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
	`atlas` text NOT NULL,
	`position` integer NOT NULL,
	`group` text NOT NULL,
	`sketch` text,
	CONSTRAINT "clues_group" CHECK("clues"."group" in ('language', 'nature', 'road', 'signs', 'poles', 'buildings', 'plates', 'stores'))
);
--> statement-breakpoint
CREATE TABLE `countries` (
	`place` text PRIMARY KEY NOT NULL,
	`native_name` text NOT NULL,
	`vehicle_code` text NOT NULL,
	`calling_code` text NOT NULL,
	`domain` text,
	`currency` text NOT NULL,
	`drives_left` integer NOT NULL,
	`schengen` integer NOT NULL,
	FOREIGN KEY (`place`) REFERENCES `places`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `countries_vehicleCode_unique` ON `countries` (`vehicle_code`);--> statement-breakpoint
CREATE UNIQUE INDEX `countries_domain_unique` ON `countries` (`domain`);--> statement-breakpoint
CREATE TABLE `country_texts` (
	`place` text NOT NULL,
	`locale` text NOT NULL,
	`capital` text NOT NULL,
	`largest_city` text NOT NULL,
	`languages` text NOT NULL,
	`currency` text NOT NULL,
	`aliases` text NOT NULL,
	PRIMARY KEY(`place`, `locale`),
	FOREIGN KEY (`place`) REFERENCES `countries`(`place`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `history_texts` (
	`atlas` text NOT NULL,
	`year` integer NOT NULL,
	`locale` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`atlas`, `year`, `locale`)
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
	`atlas` text NOT NULL,
	`name` text NOT NULL,
	`month` integer NOT NULL,
	`day` integer,
	`weekday` integer,
	`nth` integer,
	CONSTRAINT "holidays_rule" CHECK(("holidays"."day" is not null and "holidays"."weekday" is null and "holidays"."nth" is null) or ("holidays"."day" is null and "holidays"."weekday" is not null and "holidays"."nth" is not null))
);
--> statement-breakpoint
CREATE TABLE `lookalike_place_texts` (
	`lookalike` text NOT NULL,
	`place` text NOT NULL,
	`locale` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`lookalike`, `place`, `locale`),
	FOREIGN KEY (`lookalike`,`place`) REFERENCES `lookalike_places`(`lookalike`,`place`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `lookalike_places` (
	`lookalike` text NOT NULL,
	`place` text NOT NULL,
	`position` integer NOT NULL,
	PRIMARY KEY(`lookalike`, `place`),
	FOREIGN KEY (`lookalike`) REFERENCES `lookalikes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`place`) REFERENCES `places`(`id`) ON UPDATE no action ON DELETE no action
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
	`atlas` text NOT NULL,
	`position` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `mixup_texts` (
	`atlas` text NOT NULL,
	`position` integer NOT NULL,
	`locale` text NOT NULL,
	`a` text NOT NULL,
	`b` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`atlas`, `position`, `locale`)
);
--> statement-breakpoint
CREATE TABLE `note_texts` (
	`atlas` text NOT NULL,
	`topic` text NOT NULL,
	`position` integer NOT NULL,
	`locale` text NOT NULL,
	`title` text NOT NULL,
	`text` text NOT NULL,
	PRIMARY KEY(`atlas`, `topic`, `position`, `locale`),
	CONSTRAINT "note_texts_topic" CHECK("note_texts"."topic" in ('flag', 'nature', 'daily', 'street-order'))
);
--> statement-breakpoint
CREATE TABLE `photo_texts` (
	`place` text NOT NULL,
	`locale` text NOT NULL,
	`caption` text NOT NULL,
	PRIMARY KEY(`place`, `locale`),
	FOREIGN KEY (`place`) REFERENCES `photos`(`place`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `photos` (
	`place` text PRIMARY KEY NOT NULL,
	`author` text NOT NULL,
	`license` text NOT NULL,
	`page` text NOT NULL,
	FOREIGN KEY (`place`) REFERENCES `places`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `place_texts` (
	`place` text NOT NULL,
	`locale` text NOT NULL,
	`name` text NOT NULL,
	`fact` text NOT NULL,
	`hook` text NOT NULL,
	`landscape` text NOT NULL,
	`marker` text NOT NULL,
	`plate` text NOT NULL,
	PRIMARY KEY(`place`, `locale`),
	FOREIGN KEY (`place`) REFERENCES `places`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `places` (
	`id` text PRIMARY KEY NOT NULL,
	`atlas` text NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`capital` text NOT NULL,
	`largest_city` text NOT NULL,
	`population` integer NOT NULL,
	`area_km2` real NOT NULL,
	`region` text NOT NULL,
	`time_zone` text NOT NULL,
	`split_time_zone` integer NOT NULL,
	`capital_lon` real NOT NULL,
	`capital_lat` real NOT NULL,
	`joined_year` integer,
	`left_year` integer,
	CONSTRAINT "places_atlas" CHECK("places"."atlas" in ('us', 'europe')),
	CONSTRAINT "places_region" CHECK(("places"."atlas" = 'us' and "places"."region" in ('west', 'midwest', 'south', 'northeast')) or ("places"."atlas" = 'europe' and "places"."region" in ('north', 'west', 'central', 'south', 'southeast', 'east', 'caucasus'))),
	CONSTRAINT "places_time_zone" CHECK("places"."time_zone" in ('eastern', 'central', 'mountain', 'arizona', 'pacific', 'alaska', 'hawaii', 'iceland', 'west-europe', 'central-europe', 'east-europe', 'moscow', 'caucasus'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `places_atlas_name_unique` ON `places` (`atlas`,`name`);--> statement-breakpoint
CREATE UNIQUE INDEX `places_atlas_slug_unique` ON `places` (`atlas`,`slug`);--> statement-breakpoint
CREATE TABLE `question_texts` (
	`atlas` text NOT NULL,
	`position` integer NOT NULL,
	`locale` text NOT NULL,
	`question` text NOT NULL,
	`answer` text NOT NULL,
	`wrong` text NOT NULL,
	`note` text NOT NULL,
	PRIMARY KEY(`atlas`, `position`, `locale`)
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
	`atlas` text NOT NULL,
	`position` integer NOT NULL,
	`place` text,
	`lon` real NOT NULL,
	`lat` real NOT NULL,
	FOREIGN KEY (`place`) REFERENCES `places`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `state_texts` (
	`place` text NOT NULL,
	`locale` text NOT NULL,
	`nickname` text NOT NULL,
	PRIMARY KEY(`place`, `locale`),
	FOREIGN KEY (`place`) REFERENCES `states`(`place`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `states` (
	`place` text PRIMARY KEY NOT NULL,
	`nickname` text NOT NULL,
	`electoral_votes` integer NOT NULL,
	`admitted_order` integer NOT NULL,
	`front_plate` integer NOT NULL,
	FOREIGN KEY (`place`) REFERENCES `places`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `states_admittedOrder_unique` ON `states` (`admitted_order`);--> statement-breakpoint
CREATE TABLE `stop_places` (
	`place` text PRIMARY KEY NOT NULL,
	`stop` text NOT NULL,
	`position` integer NOT NULL,
	FOREIGN KEY (`place`) REFERENCES `places`(`id`) ON UPDATE no action ON DELETE no action,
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
	`atlas` text NOT NULL,
	`position` integer NOT NULL
);
