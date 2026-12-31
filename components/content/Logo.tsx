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
import Image from "next-image-export-optimizer";
import type { StaticImageData } from "next/image";
import type React from "react";

import type { LogoAsset } from "@/constants/logos";

interface LogoProps {
    logo: LogoAsset;
    height?: string;
}

// Logos are limited by height, so their width follows from the aspect ratio.
const logoSizes = (image: StaticImageData, height: string): string =>
    `calc(${height} * ${String(image.width / image.height)})`;

const Logo = ({ logo, height = "3em" }: LogoProps): React.ReactElement => (
    <div className="relative my-2" style={{ height }}>
        <Image
            data-testid="logo-light"
            alt={logo.alt}
            src={logo.srcLight}
            fill
            sizes={logoSizes(logo.srcLight, height)}
            className="object-scale-down object-left-top dark:hidden"
        />
        <Image
            data-testid="logo-dark"
            alt={logo.alt}
            src={logo.srcDark}
            fill
            sizes={logoSizes(logo.srcDark, height)}
            className="hidden object-scale-down object-left-top dark:block"
        />
    </div>
);

export default Logo;
