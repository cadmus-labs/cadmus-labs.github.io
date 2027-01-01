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
 * © 2027 Cadmus Labs. All rights reserved.
 */
import type { Route } from "@/constants/routes";

export const getRoutePaths = (routes: Record<string, Route>): string[] =>
    Object.values(routes).flatMap((route) => [
        route.path,
        ...getRoutePaths(route.subRoutes ?? {}),
    ]);
