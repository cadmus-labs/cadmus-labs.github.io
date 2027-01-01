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

import {
    Link,
    List,
    ListItem,
    Paragraph,
    Section,
    SectionHeading,
    Title,
} from "@/components/content";
import { CONTACT_EMAIL } from "@/constants/metadata";
import { WebsiteHome } from "@/constants/routes";

export const metadata: Metadata = {
    title: WebsiteHome.subRoutes["/privacy"].name,
    description: "What the Cadmus Labs website collects, and why.",
};

const PrivacyPolicy = (): React.ReactElement => (
    <>
        <Title>{WebsiteHome.subRoutes["/privacy"].name}</Title>
        <Section>
            <Paragraph>
                This policy covers this website. Each game or app we release
                will have its own.
            </Paragraph>
        </Section>
        <Section labelledById="who-we-are">
            <SectionHeading id="who-we-are">Who we are</SectionHeading>
            <Paragraph>
                Cadmus Labs is the trading name of Nadun De Silva, an individual
                based in New Zealand. Contact:{" "}
                <Link
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="wrap-anywhere underline"
                >
                    {CONTACT_EMAIL}
                </Link>
                .
            </Paragraph>
        </Section>
        <Section labelledById="what-is-collected-and-why">
            <SectionHeading id="what-is-collected-and-why">
                What is collected, and why
            </SectionHeading>
            <List component="ul">
                <ListItem>
                    <strong>Usage statistics.</strong> Google Analytics, loaded
                    through Google Tag Manager, records the pages you visit,
                    your approximate location, your browser and device, and how
                    fast pages load. It stores an identifier in cookies such as{" "}
                    <code>_ga</code>. We use this to understand and improve the
                    site. See{" "}
                    <Link
                        href="https://policies.google.com/technologies/partner-sites"
                        target="_blank"
                        className="underline"
                    >
                        How Google uses information from sites or apps that use
                        our services
                    </Link>
                    .
                </ListItem>
                <ListItem>
                    <strong>Error and performance reports.</strong> Sentry
                    receives technical details when something goes wrong, and
                    performance measurements from a sample of visits. They can
                    include the page address, the page you came from, your
                    browser, and messages logged by the site. We have set it not
                    to record your IP address. We use this to find and fix
                    problems.
                </ListItem>
                <ListItem>
                    <strong>Hosting.</strong> GitHub hosts this site, and logs
                    visitors&apos; IP addresses for security. See{" "}
                    <Link
                        href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                        target="_blank"
                        className="underline"
                    >
                        GitHub&apos;s privacy statement
                    </Link>
                    .
                </ListItem>
                <ListItem>
                    <strong>Emails.</strong> If you email us, we use your
                    address and message to reply. Our email is provided by
                    Google.
                </ListItem>
            </List>
        </Section>
        <Section labelledById="where-it-goes">
            <SectionHeading id="where-it-goes">Where it goes</SectionHeading>
            <Paragraph>
                Google, Sentry and GitHub process this information for us and
                may store it outside New Zealand. We do not sell it.
            </Paragraph>
        </Section>
        <Section labelledById="your-choices">
            <SectionHeading id="your-choices">Your choices</SectionHeading>
            <Paragraph>
                Giving us information is voluntary. You can block cookies or
                scripts in your browser, and the site will still work. Emailing
                us is optional.
            </Paragraph>
        </Section>
        <Section labelledById="your-rights">
            <SectionHeading id="your-rights">Your rights</SectionHeading>
            <Paragraph>
                You can ask for the personal information we hold about you, and
                ask us to correct it, by emailing us. If you are unhappy with
                our answer, you can complain to the{" "}
                <Link
                    href="https://www.privacy.org.nz/your-rights/making-a-complaint-to-the-privacy-commissioner/"
                    target="_blank"
                    className="underline"
                >
                    Office of the Privacy Commissioner
                </Link>
                .
            </Paragraph>
            <Paragraph>Last updated: 1 January 2027</Paragraph>
        </Section>
    </>
);

export default PrivacyPolicy;
