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
 * © 2027 Cadmus Labs. All rights reserved.
 */
import type { Metadata } from "next";
import type React from "react";

import { Paragraph, Section } from "@/components/content";
import { MAIN_DESCRIPTION } from "@/constants/metadata";

export const metadata: Metadata = {
    title: "About",
    description: "What Cadmus Labs is, and what it makes.",
};

const About = (): React.ReactElement => (
    <>
        <h1 className="text-2xl tracking-normal">About</h1>
        <Section>
            <Paragraph>{MAIN_DESCRIPTION}</Paragraph>
            <Paragraph>
                Our first releases are in development. This site is where we
                will announce them, and where you will find support and privacy
                information for each one.
            </Paragraph>
        </Section>
    </>
);

export default About;
