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

import type { Route } from "next";
import { useSelectedLayoutSegment } from "next/navigation";
import type React from "react";

import { Link, Logo } from "@/components/content";
import { Logos } from "@/constants/logos";
import { cn } from "@/shadcn/lib/cn";
import { buttonVariants } from "@/shadcn/ui";

interface TabPage {
    segment: string | null;
    path: Route;
    title: string;
}

const tabPages: TabPage[] = [
    {
        segment: null,
        path: "/solutions/website-oracle",
        title: "Overview",
    },
    {
        segment: "terms-of-use",
        path: "/solutions/website-oracle/terms-of-use",
        title: "Terms of Use",
    },
];

interface WebsiteOracleProps {
    children: React.ReactNode;
}

const WebsiteOracle = ({
    children,
}: WebsiteOracleProps): React.ReactElement => {
    const selectedSegment = useSelectedLayoutSegment();
    return (
        <>
            <h1 className="text-2xl tracking-normal">
                Website Oracle: Your Ultimate Website Analysis Solution
            </h1>
            <Logo height="4em" logo={Logos.websiteOracle} />
            <Link
                href="https://rapidapi.com/cadmus-labs-cadmus-labs-admin/api/website-oracle"
                target="_blank"
                className={cn(
                    buttonVariants({ variant: "outline" }),
                    "my-4 border-primary/50 text-[0.8125rem] tracking-[0.0286em] text-primary uppercase",
                )}
            >
                View on Rapid API
            </Link>
            <nav aria-label="Website Oracle" className="flex overflow-x-auto">
                {tabPages.map((tabPage) => {
                    const isSelected = tabPage.segment === selectedSegment;
                    return (
                        <Link
                            key={tabPage.path}
                            href={tabPage.path}
                            aria-current={isSelected ? "page" : undefined}
                            className={cn(
                                "border-b-2 border-transparent px-4 py-3.5 text-sm leading-4.5 font-medium tracking-[0.0286em] whitespace-nowrap text-muted-foreground uppercase focus-visible:-outline-offset-2",
                                isSelected &&
                                    "border-secondary text-foreground",
                            )}
                        >
                            {tabPage.title}
                        </Link>
                    );
                })}
            </nav>
            {children}
        </>
    );
};

export default WebsiteOracle;
