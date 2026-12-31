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

// Next types every *.svg import as `any` so it can coexist with svgr. This
// project does not use svgr, so its SVG assets are plain static images.
declare module "@/assets/*.svg" {
    const image: import("next/image").StaticImageData;
    export default image;
}
