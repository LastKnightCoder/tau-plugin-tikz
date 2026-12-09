import { PenTool } from "lucide-react";
import {
  defineEditorElement,
  defineEditorExtension,
  insertSourceBlock,
  sourceBlockParagraphBehavior,
  type EditorDragPreviewData,
} from "@tau/plugins";
import { TikzBlock } from "./TikzBlock";
import { sourceHtml } from "./markdown";
import type { TikzElement } from "./types";

export const tikzExtension = defineEditorExtension({
  id: "tau.tikz",
  elements: [
    defineEditorElement<TikzElement>({
      type: "tikz",
      dataVersion: 1,
      collaboration: { textFields: ["content"] },
      kind: "block",
      drag: {
        self: true,
        children: true,
        preview: (element): EditorDragPreviewData =>
          element.content.trim()
            ? { label: "TikZ", text: element.content, variant: "code", icon: "diagram" }
            : { label: "TikZ", icon: "diagram" },
      },
      isVoid: true,
      isEmpty: element => !element.content,
      render: props => <TikzBlock {...props} />,
    }),
  ],
  blockPanel: [
    {
      icon: PenTool,
      title: "TikZ",
      keywords: ["tikz", "TikZ", "huitu"],
      description: "TikZ 绘图",
      onClick: editor => {
        insertSourceBlock(editor, {
          type: "tikz",
          content: "",
          children: [{ type: "formatted", text: "" }],
        });
      },
    },
  ],
  behaviorsFor: { paragraph: sourceBlockParagraphBehavior("tikz") },
  htmlSerializers: [{ type: "tikz", toHtml: sourceHtml }],
});
