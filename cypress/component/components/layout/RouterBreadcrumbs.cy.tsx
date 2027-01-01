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
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";

import RouterBreadcrumbs from "@/components/layout/RouterBreadcrumbs";
import type { Route } from "@/constants/routes";

const testRoutes = {
    "/test-page-1": { name: "Test Page 1", path: "/test-page-1" },
    "/test-page-2": {
        name: "Test Page 2",
        path: "/test-page-2",
        subRoutes: {
            "/test-page-2/test-page-2-a": {
                name: "Test Page 2 A",
                path: "/test-page-2/test-page-2-a",
            },
        },
    },
    "/test-page-3": {
        name: "Test Page 3",
        path: "/test-page-3",
        subRoutes: {
            "/test-page-3/test-page-3-a": {
                name: "Test Page 3 A",
                path: "/test-page-3/test-page-3-a",
            },
            "/test-page-3/test-page-3-b": {
                name: "Test Page 3 B",
                path: "/test-page-3/test-page-3-b",
                subRoutes: {},
            },
            "/test-page-3/test-page-3-c": {
                name: "Test Page 3 C",
                path: "/test-page-3/test-page-3-c",
                subRoutes: {
                    "/test-page-3/test-page-3-c/test-page-3-c-i": {
                        name: "Test Page 3 C I",
                        path: "/test-page-3/test-page-3-c/test-page-3-c-i",
                    },
                },
            },
        },
    },
    "/test-page-4": { name: "Test Page 4", path: "/test-page-4" },
} as Record<string, Route>;

const assertBreadcrumbs = (
    pathname: string,
    ancestors: Pick<Route, "name" | "path">[],
    currentPage?: string,
): void => {
    cy.mount(
        <PathnameContext.Provider value={pathname}>
            <RouterBreadcrumbs topLevelRoutes={testRoutes} />
        </PathnameContext.Provider>,
    );

    cy.findByRole("navigation", { name: /breadcrumb/i }).within(() => {
        cy.get("a").should("have.length", ancestors.length);
        for (const { name, path } of ancestors) {
            cy.findByRole("link", { name }).should("have.attr", "href", path);
        }
        if (currentPage === undefined) {
            cy.get("[aria-current]").should("not.exist");
        } else {
            cy.get("[aria-current='page']").should("have.text", currentPage);
        }
    });
};

const home = { name: "Home", path: "/" } as const;

describe("RouterBreadcrumbs", () => {
    it("shows the home page as the current page", () => {
        assertBreadcrumbs("/", [], "Home");
    });

    for (const route of Object.values(testRoutes)) {
        it(`shows the trail at ${route.path}`, () => {
            assertBreadcrumbs(route.path, [home], route.name);
        });

        for (const subRoute of Object.values(route.subRoutes ?? {})) {
            it(`shows the trail at ${subRoute.path}`, () => {
                assertBreadcrumbs(subRoute.path, [home, route], subRoute.name);
            });
        }
    }

    it("links to the last known page when the path goes deeper than the routes", () => {
        assertBreadcrumbs("/test-page-1/unknown", [
            home,
            { name: "Test Page 1", path: "/test-page-1" },
        ]);
    });
});
