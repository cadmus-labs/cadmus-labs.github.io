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
import type React from "react";

import { cn } from "@/shadcn/lib/cn";

interface ListItemProps {
    children: React.ReactNode;
}

export const ListItem = ({ children }: ListItemProps): React.ReactElement => (
    <li>{children}</li>
);

interface ListProps {
    component: "ul" | "ol";
    className?: string;
    children: React.ReactNode;
}

const List = ({
    component: Component,
    className,
    children,
}: ListProps): React.ReactElement => (
    <Component
        className={cn(
            "my-4 pl-10 [li>&]:my-0",
            Component === "ul"
                ? "list-disc [li>&]:list-[circle]"
                : "list-decimal",
            className,
        )}
    >
        {children}
    </Component>
);

export default List;
