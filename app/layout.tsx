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
import "./app.css";

import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import Script from "next/script";
import React from "react";

import { Link } from "@/components/content";
import RouterBreadcrumbs from "@/components/RouterBreadcrumbs";
import defaultFont from "@/components/theme/fonts";
import WebVitals from "@/components/WebVitals";
import {
    CONTACT_EMAIL,
    FULL_NAME,
    MAIN_DESCRIPTION,
    WEBSITE_PUBLIC_URL,
} from "@/constants/metadata";
import { createCspValues } from "@/utils/common/csp";

const GA_TRACKING_ID = "GTM-WGFR7MN";
const GOOGLE_SITE_VERIFICATION = "M8dg6gzVYU0noXFvsPOqknm_WjREFeNE212YeUk0g30";
const YANDEX_VERIFICATION = "e69c5a3df2c9a0e8";

export const metadata: Metadata = {
    title: FULL_NAME,
    description: MAIN_DESCRIPTION,
    metadataBase: new URL(WEBSITE_PUBLIC_URL),
    applicationName: FULL_NAME,
    authors: { name: FULL_NAME, url: WEBSITE_PUBLIC_URL },
    creator: FULL_NAME,
    publisher: FULL_NAME,
    generator: "Next.js",
    keywords: ["Cadmus Labs", "APIs", "Software Solutions"],
    referrer: "origin",
    robots: `${WEBSITE_PUBLIC_URL}/robots.txt`,
    alternates: {
        canonical: WEBSITE_PUBLIC_URL,
    },
    icons: {
        icon: `${WEBSITE_PUBLIC_URL}/icon-maskable-x512.png`,
        shortcut: `${WEBSITE_PUBLIC_URL}/icon-maskable-x512.png`,
        apple: `${WEBSITE_PUBLIC_URL}/icon-maskable-x512.png`,
    },
    manifest: `${WEBSITE_PUBLIC_URL}/manifest.webmanifest`,
    openGraph: {
        type: "website",
        title: FULL_NAME,
        description: MAIN_DESCRIPTION,
        emails: CONTACT_EMAIL,
        url: WEBSITE_PUBLIC_URL,
        siteName: FULL_NAME,
        locale: "en_US",
        images: {
            url: `${WEBSITE_PUBLIC_URL}/icon-maskable-x512.png`,
            alt: FULL_NAME,
            type: "image/jpeg",
            width: 1960,
            height: 1960,
        },
    },
    verification: {
        google: GOOGLE_SITE_VERIFICATION,
        yandex: YANDEX_VERIFICATION,
    },
    appleWebApp: {
        capable: true,
        title: FULL_NAME,
        startupImage: {
            url: `${WEBSITE_PUBLIC_URL}/icon-maskable-x512.png`,
            media: "image/jpeg",
        },
        statusBarStyle: "black-translucent",
    },
    formatDetection: {
        telephone: true,
        date: true,
        address: true,
        email: true,
        url: true,
    },
};

export const viewport: Viewport = {
    themeColor: [
        {
            media: "(prefers-color-scheme: light)",
            color: "#6c63ff",
        },
        {
            media: "(prefers-color-scheme: dark)",
            color: "#000000",
        },
    ],
    colorScheme: "light dark",
    minimumScale: 1,
    initialScale: 1,
    width: "device-width",
    userScalable: true,
    viewportFit: "cover",
    interactiveWidget: "resizes-visual",
};

interface RootLayoutProps {
    children: React.ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps): React.ReactElement => {
    const csps = createCspValues();
    return (
        <html
            lang="en"
            className={defaultFont.variable}
            suppressHydrationWarning
        >
            <head>
                <meta charSet="UTF-8" />

                <meta httpEquiv="X-DNS-Prefetch-Control" content="on" />
                <meta
                    httpEquiv="Strict-Transport-Security"
                    content="max-age=63072000; includeSubDomains; preload"
                />
                <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
                <meta httpEquiv="Permissions-Policy" content="" />
                <meta httpEquiv="X-Content-Type-Options" content="nosniff" />

                <meta
                    httpEquiv="Content-Security-Policy"
                    content={csps.join("; ")}
                />

                <link rel="preconnect" href="https://cadmus-labs.imgix.net" />

                <Script
                    id="json-for-linking-data"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@type": "Company",
                            "image": {
                                "height": "1960",
                                "width": "1960",
                                "url": `${WEBSITE_PUBLIC_URL}/assets/logo.png`,
                                "@type": "imageObject",
                            },
                            "url": WEBSITE_PUBLIC_URL,
                            "sameAs": ["https://github.com/cadmus-labs"],
                            "description": MAIN_DESCRIPTION,
                            "name": FULL_NAME,
                            "@context": "https://schema.org",
                        }),
                    }}
                />

                {/* Google Tag Manager */}
                <Script
                    async
                    defer
                    src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
                />
                <Script
                    id="google-tag-manager"
                    dangerouslySetInnerHTML={{
                        __html: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag() {
                            dataLayer.push(arguments);
                        }
                        gtag("js", new Date());
                        gtag("config", "${GA_TRACKING_ID}", {
                            page_path: window.location.pathname,
                        });
                    `,
                    }}
                />
            </head>
            <body>
                {/* Google Tag Manager (noscript) */}
                <noscript>
                    <iframe
                        src={`https://www.googletagmanager.com/ns.html?id=${GA_TRACKING_ID}`}
                        height="0"
                        width="0"
                        style={{
                            display: "none",
                            visibility: "hidden",
                        }}
                    ></iframe>
                </noscript>
                {/* End Google Tag Manager (noscript) */}
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                >
                    <React.StrictMode>
                        <WebVitals />
                        <div className="mx-auto max-w-300 px-4 pb-2.5 sm:px-6">
                            <header className="flex h-14 items-center sm:h-16">
                                <Link
                                    href="/"
                                    className="text-2xl tracking-normal"
                                >
                                    {FULL_NAME}
                                </Link>
                            </header>
                            <RouterBreadcrumbs />
                            <main>{children}</main>
                        </div>
                    </React.StrictMode>
                </ThemeProvider>
            </body>
        </html>
    );
};

export default RootLayout;
