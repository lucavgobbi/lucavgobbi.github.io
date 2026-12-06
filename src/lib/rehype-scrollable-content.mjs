import { visit } from "unist-util-visit";

export function rehypeScrollableContent() {
  return (tree) => {
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName === "pre") {
        node.properties.tabIndex = 0;
        node.properties.role = "region";
        node.properties.ariaLabel = "Code sample";
      }

      if (node.tagName === "table" && parent && index !== undefined) {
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
