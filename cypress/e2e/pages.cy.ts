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
import { getRoutePaths, Routes } from "@/constants/routes";

describe("pages", () => {
    it("lets visitors reach the product from the home page", () => {
        cy.visit("/");
        cy.findByRole("link", { name: /view solutions/i }).click();
        cy.location("pathname").should("eq", "/solutions");

        cy.findByRole("link", { name: /website oracle/i }).click();
        cy.location("pathname").should("eq", "/solutions/website-oracle");
        cy.findByRole("heading", { level: 1, name: /website oracle/i }).should(
            "be.visible",
        );
    });

    it("switches between the product's tabs", () => {
        cy.visit("/solutions/website-oracle");
        cy.findByRole("link", { name: /overview/i }).should(
            "have.attr",
            "aria-current",
            "page",
        );

        cy.findByRole("link", { name: /^terms of use$/i }).click();

        cy.location("pathname").should(
            "eq",
            "/solutions/website-oracle/terms-of-use",
        );
        cy.findByRole("link", { name: /^terms of use$/i }).should(
            "have.attr",
            "aria-current",
            "page",
        );
        cy.contains("Governing Law and Dispute Resolution").should("exist");
    });

    it("loads every visible image", () => {
        for (const path of ["/", ...getRoutePaths(Routes)]) {
            cy.visit(path);
            cy.get("main img:visible").each(($img) => {
                cy.wrap($img)
                    .scrollIntoView()
                    .should("have.prop", "naturalWidth")
                    .and("be.greaterThan", 0);
            });
        }
    });

    it("sends unknown URLs back to the home page", () => {
        cy.visit("/this-page-does-not-exist", { failOnStatusCode: false });

        cy.location("pathname").should("eq", "/");
    });
});
