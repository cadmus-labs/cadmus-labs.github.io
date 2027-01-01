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
import List, { ListItem } from "@/components/content/List";

describe("List", () => {
    it("keeps list markers", () => {
        cy.mount(
            <>
                <List component="ul">
                    <ListItem>Bullet</ListItem>
                </List>
                <List component="ol">
                    <ListItem>Number</ListItem>
                </List>
            </>,
        );

        cy.get("ul").should("have.css", "list-style-type", "disc");
        cy.get("ol").should("have.css", "list-style-type", "decimal");
    });
});
