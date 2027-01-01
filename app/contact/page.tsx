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

import { Link, List, Paragraph, Section } from "@/components/content";
import { CONTACT_EMAIL } from "@/constants/metadata";

export const metadata: Metadata = {
    title: "Contact and Support",
    description:
        "How to contact Cadmus Labs with questions, feedback or problems.",
};

const Contact = (): React.ReactElement => (
    <>
        <h1 className="text-2xl tracking-normal">Contact and Support</h1>
        <Section>
            <Paragraph>
                For questions, feedback or help with anything we make, email{" "}
                <Link
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="wrap-anywhere underline"
                >
                    {CONTACT_EMAIL}
                </Link>
                .
            </Paragraph>
            <Paragraph>
                If you are reporting a problem, please include:
            </Paragraph>
            <List component="ul">
                <li>the name of the game or app</li>
                <li>your device and its operating system version</li>
                <li>what happened, and what you expected to happen</li>
            </List>
        </Section>
    </>
);

export default Contact;
