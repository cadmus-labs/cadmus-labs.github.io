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
import Photo from "@/components/content/Photo";

const photo = {
    src: { src: "/test-photo/photo.png", width: 167, height: 293 },
    alt: "Test Photo Alt",
};

describe("Photo", () => {
    for (const float of ["left", "right"] as const) {
        it(`floats to the ${float}`, () => {
            cy.mount(<Photo float={float} photo={photo} />);

            cy.findByRole("img", { name: "Test Photo Alt" })
                .should("have.attr", "src")
                .and("include", "test-photo/photo");
            cy.findByRole("img", { name: "Test Photo Alt" })
                .parent()
                .should("have.css", "float", float);
        });
    }
});
