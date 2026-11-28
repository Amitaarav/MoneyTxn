import { ArrowDownLeft, Clock, CheckCircle2, XCircle } from "lucide-react";

interface OnRampTransaction {
  time: Date;
  amount: number;
  status: string;
  provider: string;
}

const statusConfig = (status: string) => {
  switch (status) {
    case "Success":
      return {
        iconBg:
          "bg-[#EEF6F3] dark:bg-[#132B24] border-[#CBE4DA] dark:border-[#1E473A]",
        iconColor: "text-[#0A4D3C] dark:text-[#6EE7B7]",
        badgeBg:
          "bg-[#EEF6F3] dark:bg-[#132B24] border-[#CBE4DA] dark:border-[#1E473A] text-[#0A4D3C] dark:text-[#6EE7B7]",
        Icon: CheckCircle2,
      };
    case "Failure":
      return {
        iconBg:
          "bg-[#FEF2F2] dark:bg-[#2C1215] border-[#FECACA] dark:border-[#5C2328]",
        iconColor: "text-[#B91C1C] dark:text-[#FCA5A5]",
        badgeBg:
          "bg-[#FEF2F2] dark:bg-[#2C1215] border-[#FECACA] dark:border-[#5C2328] text-[#B91C1C] dark:text-[#FCA5A5]",
        Icon: XCircle,
      };
    default:
      return {
        iconBg:
          "bg-[#FEF3C7] dark:bg-[#2E2009] border-[#FDE68A] dark:border-[#5C3D0E]",
        iconColor: "text-[#B45309] dark:text-[#FBBF24]",
        badgeBg:
          "bg-[#FEF3C7] dark:bg-[#2E2009] border-[#FDE68A] dark:border-[#5C3D0E] text-[#B45309] dark:text-[#FBBF24]",
        Icon: Clock,
      };
  }
};

export const OnRampTransactions = ({
  transactions,
}: {
  transactions: OnRampTransaction[];
}) => {
  if (!transactions.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center px-6">
        <div className="w-10 h-10 rounded-xl bg-[#EAECE5] dark:bg-[#17211E] flex items-center justify-center mb-3">
          <Clock size={16} className="text-[#55665F] dark:text-[#8CA097]" />
        </div>
        <p className="text-[14.5px] font-semibold text-[#111815] dark:text-[#E7ECE9] mb-1">
          No bank deposits yet
        </p>
        <p className="text-[12.5px] text-[#64766E] dark:text-[#8CA097]">
          Your OnRamp bank transfers and settlement states will appear here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="px-6 py-4 border-b border-[#EAECE5] dark:border-[#1E2A26]">
        <h2 className="text-[15px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
          Recent bank deposits
        </h2>
      </div>
      <div className="divide-y divide-[#EAECE5] dark:divide-[#1E2A26]">
        {transactions.map((t, i) => {
          const { iconBg, iconColor, badgeBg, Icon } = statusConfig(t.status);

          return (
            <div
              key={i}
              className="flex items-center justify-between px-6 py-4 hover:bg-[#F9FAF8] dark:hover:bg-[#141D1A] transition-colors duration-150"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border flex-shrink-0 ${iconBg}`}
                >
                  <ArrowDownLeft size={15} className={iconColor} />
                </div>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-medium text-[#111815] dark:text-[#E7ECE9] truncate">
                    {t.provider}
                  </p>
                  <p className="text-[12px] text-[#64766E] dark:text-[#8CA097] mt-0.5">
                    {new Date(t.time).toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-[14px] font-semibold text-[#0A4D3C] dark:text-[#34D399] tabular-nums">
                  +₹
                  {(t.amount / 100).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold border rounded-full px-2.5 py-0.5 mt-1 ${badgeBg}`}
                >
                  <Icon size={10} />
                  {t.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
