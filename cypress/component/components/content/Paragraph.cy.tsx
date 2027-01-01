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
import Paragraph from "@/components/content/Paragraph";

describe("Paragraph", () => {
    it("shows a paragraph's content", () => {
        cy.mount(<Paragraph>Test Paragraph</Paragraph>);

        cy.contains("p", "Test Paragraph").should("be.visible");
    });

    it("justifies text only on wide screens", () => {
        cy.viewport(1280, 768);
        cy.mount(<Paragraph>Test Paragraph</Paragraph>);
        cy.get("p").should("have.css", "text-align", "justify");

        cy.viewport(320, 768);
        cy.get("p").should("have.css", "text-align", "start");
    });
});
