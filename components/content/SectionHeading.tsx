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
import type React from "react";

interface SectionHeadingProps {
    children: React.ReactNode;
    id?: string;
}

const SectionHeading = ({
    children,
    id,
}: SectionHeadingProps): React.ReactElement => (
    <h2
        id={id}
        className="pt-4 text-xl leading-8 font-medium tracking-[0.0075em]"
    >
        {children}
    </h2>
);

export default SectionHeading;
