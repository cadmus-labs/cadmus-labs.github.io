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
import Section from "@/components/content/Section";
import SectionHeading from "@/components/content/SectionHeading";

describe("Section", () => {
    it("is a region named by its heading", () => {
        cy.mount(
            <Section labelledById="test-heading">
                <SectionHeading id="test-heading">Test Heading</SectionHeading>
            </Section>,
        );

        cy.findByRole("region", { name: "Test Heading" }).should("be.visible");
    });

    it("shows a section's content", () => {
        cy.mount(<Section>Test Section</Section>);

        cy.contains("Test Section").should("be.visible");
    });
});
