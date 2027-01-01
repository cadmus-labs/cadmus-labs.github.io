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
import SectionHeading from "@/components/content/SectionHeading";

describe("SectionHeading", () => {
    it("exposes a section heading as a heading", () => {
        cy.mount(<SectionHeading>Test Heading</SectionHeading>);

        cy.findByRole("heading", { level: 2, name: "Test Heading" }).should(
            "be.visible",
        );
    });
});
