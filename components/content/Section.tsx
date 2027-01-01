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

interface SectionProps {
    children: React.ReactNode;
    labelledById?: string;
}

const Section = ({
    children,
    labelledById,
}: SectionProps): React.ReactElement => (
    <section aria-labelledby={labelledById} className="clear-both pt-1.25">
        {children}
    </section>
);

export default Section;
