import { Fragment } from "react";
import { shortDate } from "../utils/compare";
import { inr } from "../utils/format";

export default function CompareTable({ data, view }) {
  const n = data.series.length;

  return (
    <>
      <h3 className="title">Daily open / close (last {data.days} trading days)</h3>
      <div className="order-table">
        <table className="cmp-table" style={{ minWidth: 90 + n * 170 }}>
          <colgroup>
            <col className="cmp-date-col" />
            {data.series.map((s) => (
              <Fragment key={s.symbol}>
                <col />
                <col />
              </Fragment>
            ))}
          </colgroup>
          <thead>
            <tr>
              <th rowSpan={2}>Date</th>
              {data.series.map((s) => (
                <th key={s.symbol} colSpan={2} className="cmp-group">
                  {s.symbol}
                </th>
              ))}
            </tr>
            <tr className="cmp-sub">
              {data.series.map((s) => (
                <Fragment key={s.symbol}>
                  <th className="cmp-start">Open</th>
                  <th>Close</th>
                </Fragment>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...view.dates].reverse().map((d) => (
              <tr key={d}>
                <td>{shortDate(d)}</td>
                {data.series.map((s, i) => {
                  const p = view.lookup[i][d];
                  return (
                    <Fragment key={s.symbol}>
                      <td className="cmp-start">{p ? inr(p.open) : "-"}</td>
                      <td>{p ? inr(p.close) : "-"}</td>
                    </Fragment>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}