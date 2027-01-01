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
import * as Sentry from "@sentry/nextjs";

import GlobalError from "@/app/global-error";

describe("Global error page", () => {
    beforeEach(() => {
        // The page renders its own <html>, which React rejects inside the
        // element that Cypress mounts it in.
        cy.allowConsoleError("In HTML, %s cannot be a child of <%s>.");
        cy.allowConsoleError(
            "There was an error during concurrent rendering but React was able to recover",
        );
    });

    afterEach(() => {
        Sentry.getCurrentScope().setClient(undefined);
    });

    it("shows the error and reports it to Sentry", () => {
        // GIVEN
        const error = new Error("Test Error");
        const captureException = cy.stub().as("captureException");
        Sentry.getCurrentScope().setClient({
            captureException,
        } as unknown as ReturnType<typeof Sentry.getClient>);

        // WHEN
        cy.mount(<GlobalError error={error} />);

        // THEN
        cy.contains("500").should("be.visible");
        cy.get("@captureException").should("have.been.calledWith", error);
    });
});
