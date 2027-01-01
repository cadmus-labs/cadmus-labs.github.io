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
import ContentContainer from "@/components/layout/ContentContainer";

describe("ContentContainer", () => {
    it("limits and centres the content on a wide screen", () => {
        cy.viewport(1600, 768);
        cy.mount(<ContentContainer data-testid="container" />);

        cy.findByTestId("container").then(($container) => {
            const pageWidth = $container.parents("body").width() ?? 0;
            expect($container.outerWidth()).to.eq(1200);
            expect($container.offset()?.left).to.be.closeTo(
                (pageWidth - 1200) / 2,
                1,
            );
        });
    });
});
