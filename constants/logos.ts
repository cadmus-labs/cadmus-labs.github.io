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
import type { StaticImageData } from "next/image";

import websiteOracleLogoImage from "@/assets/website-oracle-logo.jpg";

export interface LogoAsset {
    srcLight: StaticImageData;
    srcDark: StaticImageData;
    alt: string;
}

export const Logos = {
    websiteOracle: {
        srcLight: websiteOracleLogoImage,
        srcDark: websiteOracleLogoImage,
        alt: "Website Oracle",
    },
} satisfies Record<string, LogoAsset>;
