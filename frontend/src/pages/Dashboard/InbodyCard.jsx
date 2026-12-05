import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";
import ProgressBar from "../../components/ui/ProgressBar";
import { inbodyScan } from "../../data/user";

const barColors = { emerald: "bg-sky-500", sky: "bg-cyan-500", slate: "bg-indigo-500" };
const changeColors = { emerald: "text-emerald-600", sky: "text-sky-600", slate: "text-slate-500" };

export default function InbodyCard() {
  return (
    <Card as="section" aria-labelledby="inbody-title">
      <div className="flex items-center justify-between border-b border-sky-100 pb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700">Verified Scan</span>
          <h2 id="inbody-title" className="font-headline text-lg font-bold text-slate-900">InBody 770</h2>
        </div>
        <span className="text-[11px] font-medium text-slate-600">{inbodyScan.date}</span>
      </div>

      <div className="space-y-4 pt-4">
        {inbodyScan.rows.map((row) => (
          <div key={row.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">{row.label}</span>
              <span className="font-bold text-slate-900">
                {row.value} <span className={`text-[11px] font-normal ${changeColors[row.tone]}`}>({row.change})</span>
              </span>
            </div>
            <ProgressBar value={row.progress} label={row.label} color={barColors[row.tone]} className="bg-slate-100" />
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-sky-100 pt-4 text-center">
        <Link to="/profile" className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline">
          View full breakdown
          <Icon name="arrow_forward" className="text-sm" />
        </Link>
      </div>
    </Card>
  );
}
