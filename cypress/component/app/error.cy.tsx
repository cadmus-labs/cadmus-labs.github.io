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
import ErrorPage from "@/app/error";

describe("Error page", () => {
    it("lets the user retry", () => {
        const reset = cy.stub().as("reset");
        cy.mount(<ErrorPage error={new Error("Test Error")} reset={reset} />);

        cy.findByRole("alert").should("contain.text", "Something went wrong");
        cy.findByRole("button", { name: /try again/i }).click();

        cy.get("@reset").should("have.been.calledOnce");
    });
});
