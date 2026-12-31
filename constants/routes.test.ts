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

import { getRoutePaths, Routes } from "@/constants/routes";

it("collects the paths of nested routes, parents first", () => {
    expect(getRoutePaths(Routes)).toEqual([
        "/solutions",
        "/solutions/website-oracle",
    ]);
});
