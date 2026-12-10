"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface BankTransferCardProps {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  totalPrice: number | string;
}

export function BankTransferCard({
  bankName,
  accountNumber,
  accountHolder,
  totalPrice,
}: BankTransferCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg">Transfer ke Rekening Pengelola</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-base">
        <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-900 p-3 border">
          <div>
            <p className="text-sm text-slate-500">{bankName}</p>
            <p className="text-lg font-bold tracking-wide tabular-nums">{accountNumber}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">a.n. {accountHolder}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleCopy}
            className="h-11 px-4 rounded-xl text-base shrink-0"
          >
            {copied ? <Check className="size-5 text-teal-600 mr-1.5" /> : <Copy className="size-5 mr-1.5" />}
            {copied ? "Tersalin" : "Salin"}
          </Button>
        </div>

        <div className="pt-1 flex items-center justify-between">
          <span className="text-slate-600 dark:text-slate-300">Total Pembayaran</span>
          <span className="text-xl font-bold text-teal-700 dark:text-teal-400 tabular-nums">
            Rp {Number(totalPrice).toLocaleString("id-ID")}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}