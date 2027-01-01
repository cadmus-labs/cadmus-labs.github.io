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
import { WEBSITE_PUBLIC_URL } from "@/constants/metadata";
import { WebsiteHome } from "@/constants/routes";
import { getRoutePaths } from "@/utils/common/routes";

describe("search engine files", () => {
    it("lists only existing pages in the sitemap", () => {
        cy.request<string>("/sitemap.xml").then(({ body }) => {
            const locations = [...body.matchAll(/<loc>(.*?)<\/loc>/g)].map(
                (match) => match[1],
            );
            expect(locations).to.have.members(
                ["/", ...getRoutePaths(WebsiteHome.subRoutes)].map(
                    (path) => `${WEBSITE_PUBLIC_URL}${path}`,
                ),
            );
        });
        for (const path of getRoutePaths(WebsiteHome.subRoutes)) {
            cy.request(path).its("status").should("eq", 200);
        }
    });

    it("gives each page its own canonical URL", () => {
        for (const path of ["/", ...getRoutePaths(WebsiteHome.subRoutes)]) {
            cy.visit(path);
            cy.get("link[rel='canonical']")
                .should("have.prop", "href")
                .and("eq", new URL(path, WEBSITE_PUBLIC_URL).href);
        }
    });

    it("points crawlers to the sitemap", () => {
        cy.request("/robots.txt")
            .its("body")
            .should("include", `Sitemap: ${WEBSITE_PUBLIC_URL}/sitemap.xml`);
    });
});
