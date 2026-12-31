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
import "../../app/app.css";

import { mount } from "cypress/react";
import { ThemeProvider } from "next-themes";
import React from "react";

import "./commands";
import {
    assertNoResidualConsoleErrors,
    handleUncaughtException,
    patchConsoleError,
    resetConsoleGuard,
} from "./console-guard";

// Fail any component test that logs a console error or hits an uncaught
// exception - parity with the e2e suite. See cypress/support/console-guard.ts.
Cypress.on("uncaught:exception", handleUncaughtException);

beforeEach(() => {
    resetConsoleGuard();
    cy.window({ log: false }).then((win) => {
        patchConsoleError(win);
    });
});

afterEach(() => {
    assertNoResidualConsoleErrors();
});

function AllProviders({
    children,
}: {
    children: React.ReactNode;
}): React.ReactElement {
    return React.createElement(
        ThemeProvider,
        {
            attribute: "class",
            defaultTheme: "light",
            enableSystem: false,

            // React 19.3 warns on a client-rendered <script> with no data-block
            // type. next-themes' pre-hydration script never executes under this
            // client-only mount anyway; theme here comes from ThemeProvider's
            // useEffect, not the script.
            scriptProps: { type: "application/json" },
        },
        children,
    );
}

Cypress.Commands.add("mount", (component, options) =>
    mount(React.createElement(AllProviders, null, component), options),
);
