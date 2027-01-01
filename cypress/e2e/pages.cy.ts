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
describe("pages", () => {
    it("lets visitors reach the games and apps from the home page", () => {
        cy.visit("/");
        cy.findByRole("link", { name: /see what we're making/i }).click();

        cy.location("pathname").should("eq", "/games-and-apps");
        cy.findByRole("heading", { level: 1, name: "Games and Apps" }).should(
            "be.visible",
        );
    });

    it("lets visitors reach each page from the menu", () => {
        const pages = [
            { link: "Games and Apps", path: "/games-and-apps" },
            { link: "About", path: "/about" },
            { link: "Contact", path: "/contact" },
        ];
        cy.visit("/");
        for (const { link, path } of pages) {
            cy.findByRole("navigation", { name: "Main" })
                .findByRole("link", { name: link })
                .click();
            cy.location("pathname").should("eq", path);
        }

        cy.findByRole("contentinfo")
            .findByRole("link", { name: "Privacy Policy" })
            .click();
        cy.location("pathname").should("eq", "/privacy");
    });

    it("loads the image on the home page", () => {
        cy.visit("/");
        cy.get("main img:visible")
            .should("have.prop", "naturalWidth")
            .and("be.greaterThan", 0);
    });

    it("sends unknown URLs back to the home page", () => {
        cy.visit("/this-page-does-not-exist", { failOnStatusCode: false });

        cy.location("pathname").should("eq", "/");
    });
});
