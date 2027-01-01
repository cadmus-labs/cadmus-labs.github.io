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
import type React from "react";

import { Link } from "@/components/content";
import { FULL_NAME } from "@/constants/metadata";
import type { Route } from "@/constants/routes";
import ContentContainer from "./ContentContainer";

interface LayoutProps {
    children: React.ReactNode;
    topLevelRoutes: Record<string, Route>;
}

const Layout = ({
    children,
    topLevelRoutes,
}: LayoutProps): React.ReactElement => {
    const routes = Object.values(topLevelRoutes);
    return (
        <>
            <header>
                <ContentContainer className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2 sm:min-h-16">
                    <Link href="/" className="text-2xl tracking-normal">
                        {FULL_NAME}
                    </Link>
                    <nav
                        aria-label="Main"
                        className="flex flex-wrap gap-x-4 gap-y-1"
                    >
                        {routes
                            .filter((route) => !route.inFooter)
                            .map((route) => (
                                <Link key={route.path} href={route.path}>
                                    {route.menuName ?? route.name}
                                </Link>
                            ))}
                    </nav>
                </ContentContainer>
            </header>
            <main>{children}</main>
            <footer className="clear-both pt-8 pb-6.5">
                <ContentContainer className="flex flex-wrap gap-x-4 gap-y-1">
                    {routes
                        .filter((route) => route.inFooter)
                        .map((route) => (
                            <Link key={route.path} href={route.path}>
                                {route.name}
                            </Link>
                        ))}
                </ContentContainer>
            </footer>
        </>
    );
};

export default Layout;
