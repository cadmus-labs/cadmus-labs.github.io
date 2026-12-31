/*
 * Cadmus Labs - All Rights Reserved
 *
 * This source code and its associated files are the
 * confidential and proprietary information of Cadmus Labs.
 * Unauthorized reproduction, distribution, or disclosure
 * in any form, in whole or in part, is strictly prohibited
 * except as explicitly provided under a separate license
 * agreement with Cadmus Labs.
 *
 * Website: https://cadmus-labs.github.io
 *
 * © 2026 Cadmus Labs. All rights reserved.
 */
export const FULL_NAME = "Cadmus Labs";
export const CONTACT_EMAIL = "cadmuslabsinnovations@gmail.com";
export const MAIN_DESCRIPTION = `${FULL_NAME} - Innovative software solutions for businesses and individuals. Explore our offerings and drive your digital transformation.`;

export const WEBSITE_DOMAIN = "cadmus-labs.github.io";

const unsanitizedWebsiteUrl =
    process.env.NEXT_PUBLIC_WEBSITE_URL ?? `https://${WEBSITE_DOMAIN}`;
export const WEBSITE_PUBLIC_URL = unsanitizedWebsiteUrl.endsWith("/")
    ? unsanitizedWebsiteUrl.slice(0, -1)
    : unsanitizedWebsiteUrl;
