import { defineExtension } from "@lexical/extension";
import {
  $insertNodes,
  COMMAND_PRIORITY_EDITOR,
  createCommand,
} from "lexical";

import {
  ImageNode,
  $createImageNode,
} from "../nodes/ImageNode";

type ImagePayload = {
    src:string,
    alt?:string
}

export const INSERT_IMAGE_COMMAND = 
createCommand<ImagePayload>("INSERT_IMAGE_COMMAND")
export const ImageExtension = defineExtension({
    name:"sunrise/Image",
    nodes:() => [ImageNode],

    register(editor){
        return editor.registerCommand(
            INSERT_IMAGE_COMMAND,
            ({src,alt}) => {
                $insertNodes([$createImageNode(src,alt ?? "")]);
                return true
            },
            COMMAND_PRIORITY_EDITOR
        )
    }
})