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
import { expect, it } from "@jest/globals";

import type { Route } from "@/constants/routes";
import { getRoutePaths } from "@/utils/common/routes";

it("collects the paths of nested routes, parents first", () => {
    const routes = {
        "/parent": {
            name: "Parent",
            path: "/parent",
            subRoutes: {
                "/parent/child": { name: "Child", path: "/parent/child" },
            },
        },
        "/sibling": { name: "Sibling", path: "/sibling" },
    } as Record<string, Route>;

    expect(getRoutePaths(routes)).toEqual([
        "/parent",
        "/parent/child",
        "/sibling",
    ]);
});
