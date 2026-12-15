
"use client";

import { useMemo } from "react";
import { defineExtension } from "lexical";

import { LexicalExtensionComposer } from
  "@lexical/react/LexicalExtensionComposer";

import { RichTextExtension } from "@lexical/rich-text";
import { ListExtension } from "@lexical/list";
import { LinkExtension } from "@lexical/link";
import { CodeExtension } from "@lexical/code";
import { ImageExtension } from "../../editor/extension/ImageExtension";

type Props = {
  content: string;
};

export default function LexicalPreview({ content }: Props) {
const extension = useMemo(
    () =>
    defineExtension({
        name: "SunrisePreview",
        namespace: "SunrisePreview",
        editable: false,
        // 保存前のLexical JSONを読み込む
        $initialEditorState: content?.trim() || undefined,
        dependencies: [
            RichTextExtension,
            ListExtension,
            LinkExtension,
            CodeExtension,
            ImageExtension
        ],
        theme: {
            paragraph: "preview-paragraph",
            heading: {
                h1: "preview-h1",
                h2: "preview-h2",
                h3: "preview-h3",
            },
            code: "preview-code",
            text: {
                bold: "preview-bold",
                italic: "preview-italic",
                underline: "preview-underline",
            },
            },
            onError(error: Error) {
            console.error("Preview error:", error);
            },
        }),
        [content]
    );
    if (!content?.trim()) {
        return null;
    }
    return (
        <LexicalExtensionComposer extension={extension}>
        </LexicalExtensionComposer>
    );
}
