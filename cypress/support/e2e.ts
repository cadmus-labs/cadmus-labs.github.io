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
import "@cypress/code-coverage/support";

import "./commands";
import {
    assertNoResidualConsoleErrors,
    handleUncaughtException,
    patchConsoleError,
    resetConsoleGuard,
} from "./console-guard";

// Fail any test that logs a console error or hits an uncaught exception.
// See cypress/support/console-guard.ts for the mechanism.
beforeEach(() => {
    resetConsoleGuard();
});

afterEach(() => {
    assertNoResidualConsoleErrors();
});

Cypress.on("window:before:load", patchConsoleError);

Cypress.on("uncaught:exception", handleUncaughtException);
