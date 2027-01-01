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
 * © 2023 Cadmus Labs. All rights reserved.
 */
import Layout from "@/components/layout/Layout";
import type { Route } from "@/constants/routes";

const testRoutes = {
    "/menu-page": { name: "Menu Page", path: "/menu-page" },
    "/short-page": {
        name: "Page With a Long Name",
        path: "/short-page",
        menuName: "Short",
    },
    "/footer-page": {
        name: "Footer Page",
        path: "/footer-page",
        inFooter: true,
    },
} as Record<string, Route>;

describe("Layout", () => {
    beforeEach(() => {
        cy.mount(<Layout topLevelRoutes={testRoutes}>Test Content</Layout>);
    });

    it("shows the page's content", () => {
        cy.findByRole("main").should("have.text", "Test Content");
    });

    it("links to the pages from the menu, by their short name if they have one", () => {
        cy.findByRole("navigation", { name: "Main" }).within(() => {
            cy.findAllByRole("link").should("have.length", 2);
            cy.findByRole("link", { name: "Menu Page" }).should(
                "have.attr",
                "href",
                "/menu-page",
            );
            cy.findByRole("link", { name: "Short" }).should(
                "have.attr",
                "href",
                "/short-page",
            );
        });
    });

    it("links to the footer pages from the footer only", () => {
        cy.findByRole("contentinfo").within(() => {
            cy.findAllByRole("link").should("have.length", 1);
            cy.findByRole("link", { name: "Footer Page" }).should(
                "have.attr",
                "href",
                "/footer-page",
            );
        });
    });
});
