"use client";

import React, { useState } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Download, Receipt, Trash2, Calendar, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { DeleteModal } from "@/components/modals/delete-modal";
import { ViewInvoiceModal } from "@/components/modals/view-invoice-modal";

export default function PurchaseTransactionPage() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [sortBy, setSortBy] = useState("Last 7 Days");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState<string | null>(null);
  const [selectedTransaction, setSelectedTransaction] = useState<typeof transactions[0] | null>(null);

  const transactions = [
    {
      id: 1,
      invoiceId: "INV001",
      customer: "BrightWave Innovations",
      logo: "/assets/img/company/company-01.svg",
      email: "michael@example.com",
      createdDate: "12 Sep 2024",
      amount: "$200",
      paymentMethod: "Credit Card",
      status: "Paid",
    },
    {
      id: 2,
      invoiceId: "INV002",
      customer: "Stellar Dynamics",
      logo: "/assets/img/company/company-02.svg",
      email: "sophie@example.com",
      createdDate: "24 Oct 2024",
      amount: "$600",
      paymentMethod: "Paypal",
      status: "Paid",
    },
    {
      id: 3,
      invoiceId: "INV003",
      customer: "Quantum Nexus",
      logo: "/assets/img/company/company-03.svg",
      email: "cameron@example.com",
      createdDate: "18 Feb 2024",
      amount: "$200",
      paymentMethod: "Debit Card",
      status: "Paid",
    },
    {
      id: 4,
      invoiceId: "INV004",
      customer: "EcoVision Enterprises",
      logo: "/assets/img/company/company-04.svg",
      email: "doris@example.com",
      createdDate: "17 Oct 2024",
      amount: "$200",
      paymentMethod: "Paypal",
      status: "Paid",
    },
    {
      id: 5,
      invoiceId: "INV005",
      customer: "Aurora Technologies",
      logo: "/assets/img/company/company-05.svg",
      email: "thomas@example.com",
      createdDate: "20 Jul 2024",
      amount: "$400",
      paymentMethod: "Credit Card",
      status: "Paid",
    },
    {
      id: 6,
      invoiceId: "INV006",
      customer: "BlueSky Ventures",
      logo: "/assets/img/company/company-06.svg",
      email: "kathleen@example.com",
      createdDate: "10 Apr 2024",
      amount: "$200",
      paymentMethod: "Paypal",
      status: "Paid",
    },
    {
      id: 7,
      invoiceId: "INV007",
      customer: "TerraFusion Energy",
      logo: "/assets/img/company/company-07.svg",
      email: "bruce@example.com",
      createdDate: "29 Aug 2024",
      amount: "$4800",
      paymentMethod: "Credit Card",
      status: "Paid",
    },
    {
      id: 8,
      invoiceId: "INV008",
      customer: "UrbanPulse Design",
      logo: "/assets/img/company/company-08.svg",
      email: "estelle@example.com",
      createdDate: "22 Feb 2024",
      amount: "$50",
      paymentMethod: "Credit Card",
      status: "Unpaid",
    },
    {
      id: 9,
      invoiceId: "INV009",
      customer: "Nimbus Networks",
      logo: "/assets/img/company/company-09.svg",
      email: "stephen@example.com",
      createdDate: "03 Nov 2024",
      amount: "$600",
      paymentMethod: "Paypal",
      status: "Paid",
    },
    {
      id: 10,
      invoiceId: "INV010",
      customer: "Epicurean Delights",
      logo: "/assets/img/company/company-10.svg",
      email: "angela@example.com",
      createdDate: "17 Dec 2024",
      amount: "$200",
      paymentMethod: "Credit Card",
      status: "Paid",
    },
  ];

  const handleViewInvoice = (transaction: typeof transactions[0]) => {
    setSelectedTransaction(transaction);
    setInvoiceModalOpen(true);
  };

  const handleDownload = (transaction: typeof transactions[0]) => {
    // Handle download logic here
    console.log("Downloading invoice:", transaction.invoiceId);
  };

  const handleDeleteTransaction = (transaction: typeof transactions[0]) => {
    setTransactionToDelete(transaction.invoiceId);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    // Handle delete logic here
    console.log("Deleting transaction:", transactionToDelete);
    setTransactionToDelete(null);
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Purchase Transaction"
        items={[
          { label: "Superadmin" },
          { label: "Purchase Transaction List" },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43]">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Download className="mr-2 h-4 w-4" />
                  Export as PDF
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Download className="mr-2 h-4 w-4" />
                  Export as Excel
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        }
      />

      {/* Transaction Table */}
      <Card>
        <div className="p-6 border-b flex items-center justify-between flex-wrap gap-3">
          <h5 className="text-lg font-semibold">Transaction List</h5>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
              <DatePicker
                selected={startDate}
                onChange={(dates) => {
                  const [start, end] = dates as [Date | null, Date | null];
                  setStartDate(start);
                  setEndDate(end);
                }}
                startDate={startDate}
                endDate={endDate}
                selectsRange
                dateFormat="dd/MM/yyyy"
                placeholderText="dd/mm/yyyy - dd/mm/yyyy"
                className="h-9 w-48 rounded-md border border-input bg-background pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#F26522] focus:border-[#F26522]"
                wrapperClassName="w-full"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43]">
                  {selectedPaymentMethod || "Payment Method"}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSelectedPaymentMethod("Credit Card")}>Credit Card</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedPaymentMethod("Paypal")}>Paypal</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedPaymentMethod("Debit Card")}>Debit Card</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43]">
                  {selectedStatus || "Select Status"}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSelectedStatus("Paid")}>Paid</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedStatus("Unpaid")}>Unpaid</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43]">
                  Sort By : {sortBy}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSortBy("Recently Added")}>Recently Added</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("Ascending")}>Ascending</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("Descending")}>Descending</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("Last Month")}>Last Month</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("Last 7 Days")}>Last 7 Days</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox />
                </TableHead>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell>
                    <a href="#" className="text-[#F26522] hover:text-[#FE9F43]">
                      {transaction.invoiceId}
                    </a>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full border flex items-center justify-center bg-gray-100">
                        <img
                          src={transaction.logo}
                          alt={transaction.customer}
                          className="w-8 h-8"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                      <span className="font-medium">{transaction.customer}</span>
                    </div>
                  </TableCell>
                  <TableCell>{transaction.email}</TableCell>
                  <TableCell>{transaction.createdDate}</TableCell>
                  <TableCell>{transaction.amount}</TableCell>
                  <TableCell>{transaction.paymentMethod}</TableCell>
                  <TableCell>
                    <Badge className={transaction.status === "Paid" ? "bg-[#03C95A] text-white" : "bg-[#E70D0D] text-white"}>
                      <span className="w-1.5 h-1.5 rounded-full bg-white mr-1 inline-block"></span>
                      {transaction.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleViewInvoice(transaction)}
                      >
                        <Receipt className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleDownload(transaction)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleDeleteTransaction(transaction)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Modals */}
      <DeleteModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={confirmDelete}
        itemName={transactionToDelete || undefined}
      />
      <ViewInvoiceModal
        open={invoiceModalOpen}
        onOpenChange={setInvoiceModalOpen}
        invoice={selectedTransaction ? {
          invoiceId: selectedTransaction.invoiceId,
          issueDate: selectedTransaction.createdDate,
          dueDate: selectedTransaction.createdDate,
          companyName: selectedTransaction.customer,
          companyEmail: selectedTransaction.email,
          plan: "Subscription Plan",
          billingCycle: "30 Days",
          createdDate: selectedTransaction.createdDate,
          expiringOn: selectedTransaction.createdDate,
          amount: selectedTransaction.amount,
          paymentMethod: selectedTransaction.paymentMethod,
        } : null}
      />
    </div>
  );
}

