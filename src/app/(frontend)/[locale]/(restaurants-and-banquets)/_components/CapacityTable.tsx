import { Fragment } from "react";
import type { VenueCapacityContent } from "@/content/venue-capacity";
import type { Locale } from "@/i18n/locales";

type CapacityRow = VenueCapacityContent["rows"][number];
type CapacityValueKey =
  | "area"
  | "boardroom"
  | "classroom"
  | "cluster"
  | "floating"
  | "theatre"
  | "uShape";

const columnKeys = [
  "area",
  "cluster",
  "theatre",
  "classroom",
  "boardroom",
  "uShape",
  "floating",
] as const satisfies readonly CapacityValueKey[];

export function CapacityTable({
  compactMobileTitle = false,
  content,
  locale,
  redesign = false,
}: {
  compactMobileTitle?: boolean;
  content: VenueCapacityContent;
  locale: Locale;
  redesign?: boolean;
}) {
  const groups = groupRowsByLocation(content.rows);
  const numberFormat = new Intl.NumberFormat(locale);

  return (
    <section
      aria-labelledby="capacity-title"
      className={`px-5 pt-[71px] pb-[35px] sm:px-10 sm:pt-[70px] sm:pb-[60px] nav:pt-[50px] nav:pb-[60px] ${redesign ? "events-new-capacity" : ""}`}
      id={redesign ? "capacity" : undefined}
    >
      <div className="mx-auto max-w-[1340px]">
        <h2
          className={`font-display text-brand text-center leading-none font-normal nav:text-[2.5rem] ${
            compactMobileTitle ? "text-[1.875rem] sm:text-[2.5rem]" : "text-[2.5rem]"
          }`}
          id="capacity-title"
        >
          {redesign ? content.redesign.title : content.title}
        </h2>
        <div
          aria-label={content.caption}
          className={`mt-[30px] overflow-x-auto ${
            compactMobileTitle ? "nav:mt-[51px]" : "nav:mt-[50px]"
          }`}
          role="region"
          tabIndex={0}
        >
          <table className="h-[1551px] w-full min-w-[846px] table-fixed border-separate [border-spacing:2px] text-left text-sm font-semibold text-black nav:h-[1016px] nav:[border-spacing:2px_1.91px]">
            <caption className="sr-only">{content.caption}</caption>
            {!redesign ? (
              <colgroup>
                <col className="w-[34.2%]" />
                <col className="w-[9.7%]" />
                <col className="w-[8.1%]" />
                <col className="w-[8.1%]" />
                <col className="w-[10.5%]" />
                <col className="w-[11.6%]" />
                <col className="w-[8.1%]" />
                <col className="w-[9.7%]" />
              </colgroup>
            ) : null}
            <thead className="bg-panel-sage-soft text-[#134677]">
              <tr>
                <th
                  className="px-[15px] py-5 text-base leading-none font-semibold"
                  scope="col"
                >
                  {redesign ? content.redesign.hotelVenueLabel : content.hotelVenueLabel}
                </th>
                {columnKeys.map((key) => (
                  <th
                    className="px-[15px] py-5 text-center text-base leading-none font-semibold"
                    key={key}
                    scope="col"
                  >
                    {redesign && key === "area" ? content.redesign.area : content.columns[key]}
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((group) => (
              <tbody key={group.location}>
                <tr className="h-[84.47px] nav:h-[54px]">
                  <th
                    className="px-[15px] py-5 text-left text-sm leading-none font-semibold uppercase"
                    colSpan={columnKeys.length + 1}
                    scope="rowgroup"
                  >
                    {group.location}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <Fragment key={row.venue}>
                    <tr className="h-[84.47px] nav:h-[54px]">
                      <th
                        className="px-[15px] py-5 text-sm leading-none font-semibold"
                        scope="row"
                      >
                        {row.venue}
                      </th>
                      {columnKeys.map((key) => (
                        <td
                          className="px-[15px] py-5 text-center text-sm leading-none text-black"
                          key={key}
                        >
                          {row[key] === null ? "—" : numberFormat.format(row[key])}
                        </td>
                      ))}
                    </tr>
                    {row.spacerAfter ? (
                      <tr aria-hidden="true" className="h-0">
                        <td className="h-0 p-0" colSpan={columnKeys.length + 1} />
                      </tr>
                    ) : null}
                  </Fragment>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}

function groupRowsByLocation(rows: readonly CapacityRow[]) {
  const groups: { location: string; rows: CapacityRow[] }[] = [];

  for (const row of rows) {
    const currentGroup = groups.at(-1);

    if (currentGroup?.location === row.location) {
      currentGroup.rows.push(row);
    } else {
      groups.push({ location: row.location, rows: [row] });
    }
  }

  return groups;
}
