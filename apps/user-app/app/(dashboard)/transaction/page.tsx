import TransactionsPage from "../dashboard/dashboard/TransactionsPage";
import { getTransactions } from "../../lib/actions/transactions";

export default async function TransactionRoutePage() {
  const transactions = await getTransactions();
  return <TransactionsPage transactions={transactions} />;
}
