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

import { useReportWebVitals } from "next/web-vitals";
import type React from "react";

// Next's `Metric` type points at a module that ships no declarations.
interface WebVitalMetric {
    name: string;
    value: number;
    id: string;
}

interface GtagWindow {
    gtag?: (
        command: "event",
        name: string,
        params: Record<string, unknown>,
    ) => void;
}

const WebVitals = (): React.ReactElement | null => {
    useReportWebVitals((metric: WebVitalMetric) => {
        (window as unknown as GtagWindow).gtag?.("event", metric.name, {
            value: Math.round(
                metric.name === "CLS" ? metric.value * 1000 : metric.value,
            ),
            event_label: metric.id,
            non_interaction: true,
        });
    });
    return null;
};

export default WebVitals;
