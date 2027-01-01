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

import { Link, Paragraph, Section } from "@/components/content";

export const metadata: Metadata = {
    title: "Games and Apps",
    description: "The games and apps in development at Cadmus Labs.",
};

const GamesAndApps = (): React.ReactElement => (
    <>
        <h1 className="text-2xl tracking-normal">Games and Apps</h1>
        <Section>
            <Paragraph>
                We are working on our first games and apps. They are still in
                development, and we will share them here when they are ready.
            </Paragraph>
            <Paragraph>
                Want to ask about them?{" "}
                <Link href="/contact" className="underline">
                    Contact us
                </Link>
                .
            </Paragraph>
        </Section>
    </>
);

export default GamesAndApps;
