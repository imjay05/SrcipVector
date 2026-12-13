import useCompare from "../hooks/useCompare";
import CompareForm from "./CompareForm";
import CompareCards from "./CompareCards";
import CompareChart from "./CompareChart";
import CompareTable from "./CompareTable";

export default function Compare() {
  const { data, view, mode, setMode, ...form } = useCompare();

  return (
    <>
      <h3 className="title">Stock Comparison</h3>

      <CompareForm {...form} />

      {data && view && (
        <>
          <CompareCards data={data} />
          <CompareChart chart={view.chart} mode={mode} setMode={setMode} />
          <CompareTable data={data} view={view} />
        </>
      )}
    </>
  );
}