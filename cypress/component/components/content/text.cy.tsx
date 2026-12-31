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
import {
    Link,
    List,
    Paragraph,
    Section,
    SectionHeading,
} from "@/components/content";

describe("text content", () => {
    it("shows a paragraph's content", () => {
        cy.mount(<Paragraph>Test Paragraph</Paragraph>);

        cy.contains("p", "Test Paragraph").should("be.visible");
    });

    it("shows a section's content", () => {
        cy.mount(<Section>Test Section</Section>);

        cy.contains("Test Section").should("be.visible");
    });

    it("exposes a section heading as a heading", () => {
        cy.mount(<SectionHeading>Test Heading</SectionHeading>);

        cy.findByRole("heading", { level: 2, name: "Test Heading" }).should(
            "be.visible",
        );
    });

    it("keeps list markers", () => {
        cy.mount(
            <>
                <List component="ul">
                    <li>Bullet</li>
                </List>
                <List component="ol">
                    <li>Number</li>
                </List>
            </>,
        );

        cy.get("ul").should("have.css", "list-style-type", "disc");
        cy.get("ol").should("have.css", "list-style-type", "decimal");
    });

    it("protects links that open in a new tab", () => {
        cy.mount(
            <Link href="https://example.com" target="_blank">
                Test Link
            </Link>,
        );

        cy.findByRole("link", { name: /test link \(opens in a new tab\)/i })
            .should("have.attr", "rel")
            .and("include", "noopener");
    });
});
