/// <reference types="cypress" />
/// <reference types="next/image-types/global" />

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
import "@testing-library/cypress/types";
import type { MountOptions, MountReturn } from "cypress/react";

declare global {
    namespace Cypress {
        interface Chainable {
            mount(
                component: React.ReactNode,
                options?: MountOptions,
            ): Chainable<MountReturn>;

            /**
             * Whitelist console.error messages matching `pattern` for the current
             * test only, so the console-error guard does not fail it.
             */
            allowConsoleError(pattern: RegExp | string): void;
        }
    }
}
