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
 * © 2023 Cadmus Labs. All rights reserved.
 */
import type { MetadataRoute } from "next";

import { WEBSITE_PUBLIC_URL } from "@/constants/metadata";
import { WebsiteHome } from "@/constants/routes";
import { getRoutePaths } from "@/utils/common/routes";

const time = new Date();

const sitemap = (): MetadataRoute.Sitemap =>
    ["/", ...getRoutePaths(WebsiteHome.subRoutes)].map((path) => ({
        url: `${WEBSITE_PUBLIC_URL}${path}`,
        lastModified: time,
        changeFrequency: "daily",
    }));

export default sitemap;
export const dynamic = "force-static";
