CREATE TABLE `public_tool_rate_limits` (
	`scope` text NOT NULL,
	`visitor_hash` text NOT NULL,
	`window_start` text NOT NULL,
	`count` integer NOT NULL,
	PRIMARY KEY(`scope`, `visitor_hash`)
);
--> statement-breakpoint
CREATE INDEX `public_tool_rate_limits_window_idx` ON `public_tool_rate_limits` (`window_start`);--> statement-breakpoint
CREATE TABLE `public_tool_video_uses` (
	`scope` text NOT NULL,
	`subject_hash` text NOT NULL,
	`day` text NOT NULL,
	`video_id` text NOT NULL,
	PRIMARY KEY(`scope`, `subject_hash`, `day`, `video_id`)
);
--> statement-breakpoint
CREATE INDEX `public_tool_video_uses_day_idx` ON `public_tool_video_uses` (`day`);