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
import type { Route } from "next";
import Image from "next/image";
import type React from "react";

import { Link } from "@/components/content";
import { Logos, type LogoAsset } from "@/constants/logos";
import { Card, CardContent, CardDescription, CardTitle } from "@/shadcn/ui";

interface Solution {
    name: string;
    description: string;
    logo: LogoAsset;
    path: Route;
}

const solutions: Solution[] = [
    {
        name: "Website Oracle",
        description:
            "Versatile Website Analysis API capable of comprehensively analyzing and handling various aspects related to websites.",
        logo: Logos.websiteOracle,
        path: "/solutions/website-oracle",
    },
];

const Solutions = (): React.ReactElement => (
    <>
        <h1 className="text-2xl tracking-normal">Solutions</h1>
        <div className="grid pt-2 md:grid-cols-4">
            {solutions.map((solution) => (
                <Link key={solution.name} href={solution.path}>
                    <Card className="max-w-86.25 gap-0 rounded-lg py-0 text-base shadow-md ring-0 transition-shadow hover:shadow-lg">
                        <Image
                            src={solution.logo.src.light}
                            alt={solution.logo.alt}
                            width={solution.logo.width}
                            height={solution.logo.height}
                            sizes="345px"
                            className="h-auto w-full"
                        />
                        <CardContent className="p-4">
                            <CardTitle className="mb-[0.35em] text-xl leading-8 tracking-[0.0075em] text-link">
                                {solution.name}
                            </CardTitle>
                            <CardDescription>
                                {solution.description}
                            </CardDescription>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    </>
);

export default Solutions;
