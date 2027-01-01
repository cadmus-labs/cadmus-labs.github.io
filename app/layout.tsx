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

const GTM_CONTAINER_ID = "GTM-TKB9RHTQ";
const GOOGLE_SITE_VERIFICATION = "M8dg6gzVYU0noXFvsPOqknm_WjREFeNE212YeUk0g30";
const YANDEX_VERIFICATION = "e69c5a3df2c9a0e8";

export const metadata: Metadata = {
    title: { default: FULL_NAME, template: `%s | ${FULL_NAME}` },
    description: MAIN_DESCRIPTION,
    metadataBase: new URL(WEBSITE_PUBLIC_URL),
    applicationName: FULL_NAME,
    authors: { name: FULL_NAME, url: WEBSITE_PUBLIC_URL },
    creator: FULL_NAME,
    publisher: FULL_NAME,
    generator: "Next.js",
    keywords: ["Cadmus Labs", "games", "apps"],
    referrer: "origin",
    robots: `${WEBSITE_PUBLIC_URL}/robots.txt`,
    alternates: {
        // Resolved against the path of each page.
        canonical: "./",
    },
    icons: {
        icon: `${WEBSITE_PUBLIC_URL}/icon-maskable-x512.png`,
        shortcut: `${WEBSITE_PUBLIC_URL}/icon-maskable-x512.png`,
        apple: `${WEBSITE_PUBLIC_URL}/icon-maskable-x512.png`,
    },
    manifest: `${WEBSITE_PUBLIC_URL}/manifest.webmanifest`,
    openGraph: {
        type: "website",
        emails: CONTACT_EMAIL,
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

                <Script
                    id="json-for-linking-data"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@type": "Organization",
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
                    id="google-tag-manager"
                    dangerouslySetInnerHTML={{
                        __html: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag() {
                            dataLayer.push(arguments);
                        }
                        dataLayer.push({
                            "gtm.start": Date.now(),
                            event: "gtm.js",
                        });
                    `,
                    }}
                />
                <Script
                    src={`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`}
                />
            </head>
            <body>
                {/* Google Tag Manager (noscript) */}
                <noscript>
                    <iframe
                        src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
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
                            <header className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2 sm:min-h-16">
                                <Link
                                    href="/"
                                    className="text-2xl tracking-normal"
                                >
                                    {FULL_NAME}
                                </Link>
                                <nav
                                    aria-label="Main"
                                    className="flex flex-wrap gap-x-4 gap-y-1"
                                >
                                    <Link href="/games-and-apps">
                                        Games and Apps
                                    </Link>
                                    <Link href="/about">About</Link>
                                    <Link href="/contact">Contact</Link>
                                </nav>
                            </header>
                            <RouterBreadcrumbs />
                            <main>{children}</main>
                            <footer className="clear-both pt-8 pb-4">
                                <Link href="/privacy">Privacy Policy</Link>
                            </footer>
                        </div>
                    </React.StrictMode>
                </ThemeProvider>
            </body>
        </html>
    );
};

export default RootLayout;
