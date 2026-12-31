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
const stubColorScheme =
    (prefersDark: boolean) =>
    (win: Cypress.AUTWindow): void => {
        const matchMedia = win.matchMedia.bind(win);
        cy.stub(win, "matchMedia").callsFake((query: string) =>
            query === "(prefers-color-scheme: dark)"
                ? {
                      matches: prefersDark,
                      addListener: (): void => {},
                      removeListener: (): void => {},
                      addEventListener: (): void => {},
                      removeEventListener: (): void => {},
                  }
                : matchMedia(query),
        );
    };

describe("theme", () => {
    it("follows a dark system setting", () => {
        cy.visit("/", { onBeforeLoad: stubColorScheme(true) });

        cy.get("html").should("have.class", "dark");
        cy.get("body").should(
            "have.css",
            "background-color",
            "rgb(18, 18, 18)",
        );
    });

    it("follows a light system setting", () => {
        cy.visit("/", { onBeforeLoad: stubColorScheme(false) });

        cy.get("html").should("not.have.class", "dark");
        cy.get("body").should(
            "have.css",
            "background-color",
            "rgb(255, 255, 255)",
        );
    });
});
