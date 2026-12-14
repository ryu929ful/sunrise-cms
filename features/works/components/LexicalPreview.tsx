
"use client";

import { useMemo } from "react";
import { defineExtension } from "lexical";

import { LexicalExtensionComposer } from
  "@lexical/react/LexicalExtensionComposer";
import { ContentEditable } from
  "@lexical/react/LexicalContentEditable";

import { RichTextExtension } from "@lexical/rich-text";
import { ListExtension } from "@lexical/list";
import { LinkExtension } from "@lexical/link";
import { CodeExtension } from "@lexical/code";

type Props = {
  content: string;
};

export default function LexicalPreview({ content }: Props) {
  const extension = useMemo(
    () =>
      defineExtension({
        name: "SunriseWorksPreview",
        namespace: "SunriseWorksPreview",

        editable: false,

        $initialEditorState: content?.trim() || undefined,

        dependencies: [
          RichTextExtension,
          ListExtension,
          LinkExtension,
          CodeExtension,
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
          console.error("Works preview error:", error);
        },
      }),
    [content]
  );

  if (!content?.trim()) {
    return null;
  }

  return (
    <LexicalExtensionComposer
      key={content}
      extension={extension}
      contentEditable={null}
    >
      <ContentEditable
        className="outline-none"
        aria-label="制作実績プレビュー"
      />
    </LexicalExtensionComposer>
  );
}
