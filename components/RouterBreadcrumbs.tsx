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
"use client";

import type { Route as NextRoute } from "next";
import React from "react";

import { Link } from "@/components/content";
import { Routes, type Route } from "@/constants/routes";
import { useRoutePathname } from "@/hooks/useRoutePathname";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/shadcn/ui";

interface RouterBreadcrumbsProps {
    topLevelRoutes?: Record<string, Route>;
}

const RouterBreadcrumbs = ({
    topLevelRoutes = Routes,
}: RouterBreadcrumbsProps): React.ReactElement => {
    const pathnames = (useRoutePathname() ?? "").split("/").filter(Boolean);

    // Ancestors link to their page. The page itself does not, and is left out
    // when it has no entry in the routes.
    const breadcrumbs: { name: string; path?: NextRoute }[] = [
        pathnames.length > 0 ? { name: "Home", path: "/" } : { name: "Home" },
    ];
    let currentRoutes: Record<string, Route> | undefined = topLevelRoutes;
    for (const index of pathnames.keys()) {
        const route: Route | undefined =
            currentRoutes?.[`/${pathnames.slice(0, index + 1).join("/")}`];
        if (route === undefined) break;
        breadcrumbs.push(
            index < pathnames.length - 1
                ? { name: route.name, path: route.path }
                : { name: route.name },
        );
        currentRoutes = route.subRoutes;
    }

    return (
        <Breadcrumb className="my-6">
            <BreadcrumbList className="gap-2 text-base">
                {breadcrumbs.map(({ name, path }, index) => (
                    <React.Fragment key={name}>
                        {index > 0 && (
                            <BreadcrumbSeparator className="[&>svg]:size-6" />
                        )}
                        <BreadcrumbItem>
                            {path === undefined ? (
                                <BreadcrumbPage>{name}</BreadcrumbPage>
                            ) : (
                                <BreadcrumbLink render={<Link href={path} />}>
                                    {name}
                                </BreadcrumbLink>
                            )}
                        </BreadcrumbItem>
                    </React.Fragment>
                ))}
            </BreadcrumbList>
        </Breadcrumb>
    );
};

export default RouterBreadcrumbs;
