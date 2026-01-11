"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Calendar, FileText } from "lucide-react";

interface ViewInvoiceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invoice: {
    invoiceId: string;
    issueDate: string;
    dueDate: string;
    companyName: string;
    companyEmail: string;
    companyAddress?: string;
    plan: string;
    billingCycle: string;
    createdDate: string;
    expiringOn: string;
    amount: string;
    paymentMethod?: string;
  } | null;
}

export function ViewInvoiceModal({
  open,
  onOpenChange,
  invoice,
}: ViewInvoiceModalProps) {
  if (!invoice) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="p-5">
          <div className="flex justify-between items-start mb-6">
            <div>
              <img
                src="/assets/img/logo.svg"
                alt="Logo"
                className="h-10 mb-4"
              />
            </div>
            <div className="text-right">
              <h5 className="text-lg font-semibold mb-1">Invoice</h5>
              <p className="text-sm mb-1 flex items-center gap-1">
                <FileText className="h-4 w-4" />
                {invoice.invoiceId}
              </p>
              <p className="text-sm mb-1 flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Issue date : {invoice.issueDate}
              </p>
              <p className="text-sm flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Due date : {invoice.dueDate}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <p className="font-medium mb-2">Invoice From :</p>
              <div className="text-sm">
                <p className="mb-1">SmartHR</p>
                <p className="mb-1">367 Hillcrest Lane, Irvine, California, United States</p>
                <p className="mb-1">smarthr@example.com</p>
              </div>
            </div>
            <div>
              <p className="font-medium mb-2">Invoice To :</p>
              <div className="text-sm">
                <p className="mb-1">{invoice.companyName}</p>
                <p className="mb-1">{invoice.companyAddress || "367 Hillcrest Lane, Irvine, California, United States"}</p>
                <p className="mb-1">{invoice.companyEmail}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">Plan</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Billing Cycle</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Created Date</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Expiring On</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-3 text-sm">{invoice.plan}</td>
                    <td className="px-4 py-3 text-sm">{invoice.billingCycle}</td>
                    <td className="px-4 py-3 text-sm">{invoice.createdDate}</td>
                    <td className="px-4 py-3 text-sm">{invoice.expiringOn}</td>
                    <td className="px-4 py-3 text-sm">{invoice.amount}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h6 className="font-medium mb-4">Payment info:</h6>
              <p className="text-sm mb-0">{invoice.paymentMethod || "Credit Card"} - 123***********789</p>
              <div className="flex justify-between items-center mt-2">
                <p className="text-sm mb-0">Amount</p>
                <p className="font-medium">{invoice.amount}</p>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <p className="font-medium">Sub Total</p>
                <p>{invoice.amount}</p>
              </div>
              <div className="flex justify-between items-center mb-2">
                <p className="font-medium">Tax</p>
                <p>$0.00</p>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <p className="font-semibold text-lg">Total</p>
                <p className="font-semibold text-lg">{invoice.amount}</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

