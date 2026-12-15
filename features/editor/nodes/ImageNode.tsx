import type { ReactNode } from "react";
import {
    $create,
    $getState,
    $setState,
    createState,
    DecoratorNode,
} from "lexical";

const imageSrcState = createState("src",{
    parse:(value) => typeof value === "string" ? value : "",
});
const imageAltState = createState("alt",{
    parse:(value) => typeof value === "string" ? value : ""
})

export class ImageNode extends DecoratorNode<ReactNode>{
    $config() {
        return this.config("image",{
            extends:DecoratorNode,
            stateConfigs:[
                {flat:true,stateConfig:imageSrcState},
                {flat:true,stateConfig:imageAltState}
            ],
        })
    }
    isInline(): false {
        return false
    }
    createDOM():HTMLElement{
        return document.createElement("div")
    }
    updateDOM():false{
        return false
    }
    decorate():ReactNode{
        const src = $getState(this,imageSrcState)
        const alt = $getState(this,imageAltState)

        return (
            <img 
            src={src} 
            alt={alt}
            style={{
            maxWidth: "100%",
            height: "auto",
            display: "block",
            margin: "16px auto",
            }}
        />
        )
    }
}
export function $createImageNode(src:string,alt=""){
    const node = $create(ImageNode)
    $setState(node,imageAltState,alt);
    $setState(node,imageSrcState,src);

    return node
}