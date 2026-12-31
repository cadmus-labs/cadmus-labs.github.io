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

// Narrows an indexed lookup that the test already depends on existing:
// a missing element fails here with a clear message instead of as a
// TypeError further down.
export const at = <T>(items: ArrayLike<T>, index = 0): T => {
    const item = items[index];
    if (item === undefined) {
        throw new Error(
            `Expected an item at index ${String(index)}, but got ${String(items.length)} item(s)`,
        );
    }
    return item;
};
