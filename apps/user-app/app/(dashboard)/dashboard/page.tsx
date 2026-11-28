import DashboardContent from "./dashboard/DashboardContent";
import { getDashboardData } from "../../lib/actions/dashboardData";

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <DashboardContent
      balance={data.balance}
      recentTransactions={data.recentTransactions}
      spendingStats={data.spendingStats}
    />
  );
}
