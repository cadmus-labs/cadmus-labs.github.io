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
import Link from "@/components/content/Link";

describe("Link", () => {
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
