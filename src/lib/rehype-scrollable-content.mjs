import { visit } from "unist-util-visit";

export function rehypeScrollableContent() {
  return (tree) => {
    visit(tree, ["element", "mdxJsxFlowElement", "mdxJsxTextElement"], (node, index, parent) => {
      const tagName = node.type === "element" ? node.tagName : node.name;
      if (node.type === "element" && tagName === "pre") {
        node.properties.tabIndex = 0;
        node.properties.role = "region";
        node.properties.ariaLabel = "Code sample";
      }

      if (tagName === "table" && parent && index !== undefined) {
        parent.children[index] = {
          type: "element",
          tagName: "div",
          properties: { className: ["table-scroll"], tabIndex: 0, role: "region", ariaLabel: "Table" },
          children: [node],
        };
      }
    });
  };
}
