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
import type { Route as NextRoute } from "next";

export interface Route {
    name: string;
    path: NextRoute;
    /** Shown in the menu instead of `name`. */
    menuName?: string;
    /** Linked from the footer instead of the menu. */
    inFooter?: boolean;
    subRoutes?: Record<string, Route>;
}

export const WebsiteHome = {
    name: "Home",
    path: "/",
    subRoutes: {
        "/games-and-apps": {
            name: "Games and Apps",
            path: "/games-and-apps",
        },
        "/about": {
            name: "About",
            path: "/about",
        },
        "/contact": {
            name: "Contact and Support",
            path: "/contact",
            menuName: "Contact",
        },
        "/privacy": {
            name: "Privacy Policy",
            path: "/privacy",
            inFooter: true,
        },
    },
} satisfies Route;
