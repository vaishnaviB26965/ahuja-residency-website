import { Fragment } from "react";
import type { PostBlock, PostInline } from "@/content/post-content";
import { Link } from "@/i18n/navigation";

const headingClassName = "font-display pt-4 font-normal text-brand";

function InlineContent({ content }: { content: PostInline[] }) {
  return content.map((chunk, index) => {
    let value: React.ReactNode = chunk.text;
    if (chunk.bold) value = <strong>{value}</strong>;
    if (chunk.italic) value = <em>{value}</em>;
    if (chunk.href) {
      value = chunk.href.startsWith("/") ? (
        <Link className="font-medium text-brand underline underline-offset-2" href={chunk.href}>
          {value}
        </Link>
      ) : (
        <a className="font-medium text-brand underline underline-offset-2" href={chunk.href}>
          {value}
        </a>
      );
    }
    return <Fragment key={index}>{value}</Fragment>;
  });
}

export function PostContent({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="post-content space-y-6 text-base leading-[1.75] text-ink">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p key={index}>
              <InlineContent content={block.content} />
            </p>
          );
        }
        if (block.type === "heading") {
          return block.level === 2 ? (
            <h2 className={`${headingClassName} text-[1.875rem] leading-[1.2] sm:text-[2rem]`} key={index}>
              <InlineContent content={block.content} />
            </h2>
          ) : (
            <h3 className={`${headingClassName} text-[1.5rem] leading-[1.25]`} key={index}>
              <InlineContent content={block.content} />
            </h3>
          );
        }
        if (block.type === "list") {
          const List = block.ordered ? "ol" : "ul";
          return (
            <List className={`${block.ordered ? "list-decimal" : "list-disc"} space-y-2 pl-7`} key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <InlineContent content={item} />
                </li>
              ))}
            </List>
          );
        }
        return (
          <div className="overflow-x-auto" key={index}>
            <table className="min-w-full border-collapse text-left">
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td className="border border-rule px-4 py-3 align-top" key={cellIndex}>
                        <InlineContent content={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
