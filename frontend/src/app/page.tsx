import { PortfolioChart } from "@/components/PortfolioChart";
import { AiSignalFeed } from "@/components/AiSignalFeed";
import { TradingPanel } from "@/components/TradingPanel";
import { SystemHealthWidget } from "@/components/SystemHealthWidget";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");

  if (!token) {
    redirect("/login");
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-slate-900 to-slate-900/50 border-slate-800/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">Total Assets (KRW)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight text-slate-100">₩ 1,245,000,000</div>
            <p className="text-xs text-emerald-400 mt-1 flex items-center">
              +2.4% from yesterday
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-slate-900 to-slate-900/50 border-slate-800/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">Today's Realized P&L</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight text-emerald-400">+₩ 12,450,000</div>
            <p className="text-xs text-slate-500 mt-1">Based on 14 AI trades</p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-slate-900 to-slate-900/50 border-slate-800/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">Active Signals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight text-indigo-400">4</div>
            <p className="text-xs text-slate-500 mt-1">Pending execution</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[650px]">
        {/* Left Column: Chart & Trading Panel */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex-1 min-h-0">
            <PortfolioChart longRatio={65} shortRatio={35} />
          </div>
          <div className="flex-1 min-h-0">
            <TradingPanel />
          </div>
        </div>

        {/* Right Column: System Health & AI Signal Feed */}
        <div className="lg:col-span-1 flex flex-col gap-6 h-full">
          <SystemHealthWidget />
          <div className="flex-1 min-h-0">
            <AiSignalFeed />
          </div>
        </div>
      </div>

      {/* Recent Trades Table */}
      <Card className="border-slate-800/50">
        <CardHeader>
          <CardTitle>최근 자동 매매 체결 내역</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-slate-800/50">
                <TableHead>Time</TableHead>
                <TableHead>Symbol</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="border-slate-800/50">
                <TableCell>14:32:01</TableCell>
                <TableCell className="font-medium">KRW-BTC</TableCell>
                <TableCell><span className="text-emerald-400">Buy (Long)</span></TableCell>
                <TableCell>₩94,500,000</TableCell>
                <TableCell><Badge className="bg-emerald-500/20 text-emerald-400 border-0">Filled</Badge></TableCell>
              </TableRow>
              <TableRow className="border-slate-800/50">
                <TableCell>12:15:44</TableCell>
                <TableCell className="font-medium">KRW-ETH</TableCell>
                <TableCell><span className="text-emerald-400">Buy (Long)</span></TableCell>
                <TableCell>₩4,850,000</TableCell>
                <TableCell><Badge className="bg-emerald-500/20 text-emerald-400 border-0">Filled</Badge></TableCell>
              </TableRow>
              <TableRow className="border-slate-800/50">
                <TableCell>09:30:10</TableCell>
                <TableCell className="font-medium">KRW-DOGE</TableCell>
                <TableCell><span className="text-rose-400">Sell (Close)</span></TableCell>
                <TableCell>₩245.50</TableCell>
                <TableCell><Badge className="bg-emerald-500/20 text-emerald-400 border-0">Filled</Badge></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
