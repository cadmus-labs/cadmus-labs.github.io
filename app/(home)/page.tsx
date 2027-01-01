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
import Image from "next-image-export-optimizer";
import type React from "react";

import empowerWithSolutionsImage from "@/assets/empower-with-solutions.svg";
import { Link } from "@/components/content";
import { ContentContainer } from "@/components/layout";
import { MAIN_DESCRIPTION } from "@/constants/metadata";
import { cn } from "@/shadcn/lib/cn";
import { buttonVariants } from "@/shadcn/ui";

const Home = (): React.ReactElement => (
    <ContentContainer>
        <div className="grid h-[calc(70vh-3.5rem)] grid-rows-2 md:grid-cols-2 md:grid-rows-1">
            <div className="relative">
                <Image
                    src={empowerWithSolutionsImage}
                    fill
                    preload
                    fetchPriority="high"
                    alt="A person standing next to a large page layout"
                    className="object-contain"
                />
            </div>
            <div className="flex flex-col items-start justify-center gap-8 p-4">
                <h1>{MAIN_DESCRIPTION}</h1>
                <Link
                    href="/games-and-apps"
                    className={cn(
                        buttonVariants({ size: "lg" }),
                        "px-4 tracking-[0.0286em] uppercase shadow-md",
                    )}
                >
                    See what we&apos;re making
                </Link>
            </div>
        </div>
    </ContentContainer>
);

export default Home;
