export type PostInline = {
  bold?: true;
  href?: string;
  italic?: true;
  text: string;
};

export type PostBlock =
  | { content: PostInline[]; type: "paragraph" }
  | { content: PostInline[]; level: 2 | 3; type: "heading" }
  | { items: PostInline[][]; ordered: boolean; type: "list" }
  | { rows: PostInline[][][]; type: "table" };
