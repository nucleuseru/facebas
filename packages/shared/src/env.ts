import { Schema } from "effect";

const NonEmptyUrl = Schema.String.check(Schema.isMinLength(1));

export const ClientEnv = Schema.Struct({
  convexUrl: Schema.optional(NonEmptyUrl),
  convexSiteUrl: Schema.optional(NonEmptyUrl),
  siteUrl: Schema.optional(NonEmptyUrl),
});

export type ClientEnv = typeof ClientEnv.Type;

export interface RawClientEnv {
  readonly convexUrl?: string | undefined;
  readonly convexSiteUrl?: string | undefined;
  readonly siteUrl?: string | undefined;
}

const trimOptional = (value: string | undefined): string | undefined => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
};

export const parseClientEnv = (raw: RawClientEnv): ClientEnv => {
  const convexUrl = trimOptional(raw.convexUrl);
  const convexSiteUrl = trimOptional(raw.convexSiteUrl);
  const siteUrl = trimOptional(raw.siteUrl);

  return Schema.decodeSync(ClientEnv)({
    ...(convexUrl !== undefined ? { convexUrl } : {}),
    ...(convexSiteUrl !== undefined ? { convexSiteUrl } : {}),
    ...(siteUrl !== undefined ? { siteUrl } : {}),
  });
};
