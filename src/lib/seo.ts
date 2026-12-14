import type { Metadata } from "next";
import { env } from "./env";

export interface ConstructMetadataOptions {
  title?: string | undefined;
  description?: string | undefined;
  path?: string | undefined;
  image?: string | undefined;
  noIndex?: boolean | undefined;
}

export function constructMetadata({
  title,
  description = "",
  path = "/",
  image,
  noIndex = false,
}: ConstructMetadataOptions = {}): Metadata {
  const siteName = env.NEXT_PUBLIC_SITE_NAME;
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const url = new URL(path, env.NEXT_PUBLIC_SITE_URL).toString();

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
