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
import Title from "@/components/content/Title";

describe("Title", () => {
    it("exposes the page title as the top-level heading", () => {
        cy.mount(<Title>Test Title</Title>);

        cy.findByRole("heading", { level: 1, name: "Test Title" }).should(
            "be.visible",
        );
    });
});
