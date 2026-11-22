import { useState } from "react";
import { SidebarNavigation } from "@/components/sidebar-navigation";
import { TransactionHistory } from "@/components/transaction-history";
import { AddTransactionForm } from "@/components/add-transaction-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { PeriodType } from "@/hooks/use-transactions";

export default function Transactions() {
  const [period, setPeriod] = useState<PeriodType>("all");

  return (
    <div className="flex min-h-screen">
      <SidebarNavigation />
      <main className="flex-1 p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Transactions</h1>
          <p className="text-muted-foreground">Manage your transactions</p>
        </div>
        
        <Tabs defaultValue="list" className="mb-8">
          <TabsList>
            <TabsTrigger value="list">Transaction List</TabsTrigger>
            <TabsTrigger value="add">Add Transaction</TabsTrigger>
          </TabsList>
          <TabsContent value="list" className="mt-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle>Transaction History</CardTitle>
                <Select value={period} onValueChange={(value) => setPeriod(value as PeriodType)}>
                  <SelectTrigger className="h-9 w-[160px]" aria-label="Period">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="thisMonth">This Month</SelectItem>
                    <SelectItem value="lastMonth">Last Month</SelectItem>
                    <SelectItem value="last3Months">Last 3 Months</SelectItem>
                    <SelectItem value="thisYear">This Year</SelectItem>
                  </SelectContent>
                </Select>
              </CardHeader>
              <Separator />
              <CardContent className="pt-6">
                <TransactionHistory period={period} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="add" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Add New Transaction</CardTitle>
              </CardHeader>
              <Separator />
              <CardContent className="pt-6">
                <AddTransactionForm />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}