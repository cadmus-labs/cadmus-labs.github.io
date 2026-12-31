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
import NextBundleAnalyzer from "@next/bundle-analyzer";
import { withSentryConfig } from "@sentry/nextjs/config";
import nextPwa from "next-pwa";

const withBundleAnalyzer = NextBundleAnalyzer({
    enabled: process.env.ANALYZE === "true",
});

const withPWA = nextPwa({
    disable:
        process.env.NODE_ENV === "development" ||
        process.env.BUILD_TYPE === "test",
    dest: "public",
    register: true,

    // Pages never load the original images or, outside of developer tools, the
    // source maps, so caching them would only slow down the installation.
    buildExcludes: [/static\/media\/.*\.(webp|jpe?g|png|gif)$/i, /\.map$/],
});

const sentryConfig = {
    // Uploading source maps needs credentials, which only the deploy build has.
    sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
    org: process.env.SENTRY_ORG,
    project: process.env.SENTRY_PROJECT,
    authToken: process.env.SENTRY_AUTH_TOKEN,
    widenClientFileUpload: true,
    silent: !process.env.CI,
    telemetry: false,
};

const nextConfig = withBundleAnalyzer(
    withPWA({
        output: "export",
        images: {
            loader: "custom",
            imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
            deviceSizes: [640, 720, 750, 828, 1080, 1200, 1920, 2048, 3840],
        },
        transpilePackages: ["next-image-export-optimizer"],
        productionBrowserSourceMaps: true,
        reactStrictMode: true,
        env: {
            nextImageExportOptimizer_imageFolderPath: "public/images",
            nextImageExportOptimizer_exportFolderPath: "./out",
            nextImageExportOptimizer_quality: "75",
            nextImageExportOptimizer_storePicturesInWEBP: "true",
            nextImageExportOptimizer_exportFolderName: "optimized-images",
            nextImageExportOptimizer_generateAndUseBlurImages: "true",
            nextImageExportOptimizer_remoteImageCacheTTL: "0",
        },
    }),
);

export default withSentryConfig(nextConfig, sentryConfig);
