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
import type React from "react";

interface ParagraphProps {
    children: React.ReactNode;
}

const Paragraph = ({ children }: ParagraphProps): React.ReactElement => (
    <p className="pt-4 sm:text-justify">{children}</p>
);

export default Paragraph;
