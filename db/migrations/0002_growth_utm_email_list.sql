CREATE TABLE "email_subscriptions" (
	"email" text PRIMARY KEY NOT NULL,
	"consent_at" timestamp with time zone NOT NULL,
	"consent_text" text NOT NULL,
	"unsubscribed_at" timestamp with time zone,
	CONSTRAINT "email_subscriptions_email_check" CHECK ("email_subscriptions"."email" = lower(btrim("email_subscriptions"."email")))
);
--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "utm_source" varchar(64);--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "utm_medium" varchar(64);--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "utm_campaign" varchar(64);