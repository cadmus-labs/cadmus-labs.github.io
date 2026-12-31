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
import Logo from "@/components/content/Logo";
import type { LogoAsset } from "@/constants/logos";

const logo: LogoAsset = {
    srcLight: { src: "/test-logo/light.png", width: 280, height: 80 },
    srcDark: { src: "/test-logo/dark.png", width: 280, height: 80 },
    alt: "Test Logo Alt",
};

describe("Logo", () => {
    it("uses the default height", () => {
        cy.mount(<Logo logo={logo} />);

        cy.findByTestId("logo-light")
            .parent()
            .should("have.css", "height", "48px");
    });

    it("uses the requested height", () => {
        cy.mount(<Logo logo={logo} height="4.5em" />);

        cy.findByTestId("logo-light")
            .parent()
            .should("have.css", "height", "72px");
    });

    it("exposes only the light logo in light mode", () => {
        cy.mount(<Logo logo={logo} />);

        cy.findByRole("img", { name: "Test Logo Alt" }).should(
            "have.attr",
            "data-testid",
            "logo-light",
        );
    });

    it("exposes only the dark logo in dark mode", () => {
        // GIVEN - the theme next-themes reads when it mounts
        cy.window().then((win) => {
            win.localStorage.setItem("theme", "dark");
        });

        // WHEN
        cy.mount(<Logo logo={logo} />);

        // THEN
        cy.get("html").should("have.class", "dark");
        cy.findByTestId("logo-light").should("not.be.visible");
        cy.findByRole("img", { name: "Test Logo Alt" }).should(
            "have.attr",
            "data-testid",
            "logo-dark",
        );
    });
});
