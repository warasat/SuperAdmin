"use client";

import React, { useState, useEffect } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Download, Receipt, Trash2, Calendar, ChevronDown, TrendingUp } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import dynamic from "next/dynamic";
import { DeleteModal } from "@/components/modals/delete-modal";
import { ViewInvoiceModal } from "@/components/modals/view-invoice-modal";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function SubscriptionPage() {
  const [mounted, setMounted] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [sortBy, setSortBy] = useState("Last 7 Days");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [subscriptionToDelete, setSubscriptionToDelete] = useState<string | null>(null);
  const [selectedSubscription, setSelectedSubscription] = useState<typeof subscriptions[0] | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = [
    {
      title: "Total Transaction",
      value: "$5,340",
      change: "+19.01%",
      changeType: "success",
      chartData: [6, 2, 8, 4, 3, 8, 1, 3, 6, 5, 9, 2, 8, 1, 4, 8, 9, 8, 2, 1],
      chartColor: "#F26522", // Primary orange
    },
    {
      title: "Total Subscribers",
      value: "600",
      change: "+19.01%",
      changeType: "success",
      chartData: [6, 2, 8, 4, 3, 8, 1, 3, 6, 5, 9, 2, 8, 1, 4, 8, 9, 8, 2, 1],
      chartColor: "#1B84FF", // Info blue
    },
    {
      title: "Active Subscribers",
      value: "560",
      change: "+19.01%",
      changeType: "success",
      chartData: [6, 2, 8, 4, 3, 8, 1, 3, 6, 5, 9, 2, 8, 1, 4, 8, 9, 8, 2, 1],
      chartColor: "#03C95A", // Success green
    },
    {
      title: "Expired Subscribers",
      value: "40",
      change: "+19.01%",
      changeType: "success",
      chartData: [6, 2, 8, 4, 3, 8, 1, 3, 6, 5, 9, 2, 8, 1, 4, 8, 9, 8, 2, 1],
      chartColor: "#E70D0D", // Danger red
    },
  ];

  const subscriptions = [
    {
      id: 1,
      subscriber: "BrightWave Innovations",
      logo: "/assets/img/company/company-01.svg",
      plan: "Advanced (Monthly)",
      billingCycle: "30 Days",
      paymentMethod: "Credit Card",
      amount: "$200",
      createdDate: "12 Sep 2024",
      expiringOn: "11 Oct 2024",
      status: "Paid",
    },
    {
      id: 2,
      subscriber: "Stellar Dynamics",
      logo: "/assets/img/company/company-02.svg",
      plan: "Basic (Yearly)",
      billingCycle: "365 Days",
      paymentMethod: "Paypal",
      amount: "$600",
      createdDate: "24 Oct 2024",
      expiringOn: "23 Oct 2025",
      status: "Paid",
    },
    {
      id: 3,
      subscriber: "Quantum Nexus",
      logo: "/assets/img/company/company-03.svg",
      plan: "Advanced (Monthly)",
      billingCycle: "30 Days",
      paymentMethod: "Debit Card",
      amount: "$200",
      createdDate: "18 Feb 2024",
      expiringOn: "17 Mar 2024",
      status: "Paid",
    },
    {
      id: 4,
      subscriber: "EcoVision Enterprises",
      logo: "/assets/img/company/company-04.svg",
      plan: "Advanced (Monthly)",
      billingCycle: "30 Days",
      paymentMethod: "Paypal",
      amount: "$200",
      createdDate: "17 Oct 2024",
      expiringOn: "16 Nov 2024",
      status: "Paid",
    },
    {
      id: 5,
      subscriber: "Aurora Technologies",
      logo: "/assets/img/company/company-05.svg",
      plan: "Enterprise (Monthly)",
      billingCycle: "30 Days",
      paymentMethod: "Credit Card",
      amount: "$400",
      createdDate: "20 Jul 2024",
      expiringOn: "19 Aug 2024",
      status: "Paid",
    },
    {
      id: 6,
      subscriber: "BlueSky Ventures",
      logo: "/assets/img/company/company-06.svg",
      plan: "Advanced (Monthly)",
      billingCycle: "30 Days",
      paymentMethod: "Paypal",
      amount: "$200",
      createdDate: "10 Apr 2024",
      expiringOn: "19 Aug 2024",
      status: "Paid",
    },
    {
      id: 7,
      subscriber: "TerraFusion Energy",
      logo: "/assets/img/company/company-07.svg",
      plan: "Enterprise (Yearly)",
      billingCycle: "365 Days",
      paymentMethod: "Credit Card",
      amount: "$4800",
      createdDate: "29 Aug 2024",
      expiringOn: "28 Aug 2025",
      status: "Paid",
    },
  ];

  const getChartOptions = (data: number[], color: string) => ({
    chart: {
      type: "line" as const,
      height: 50,
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    stroke: {
      curve: "smooth" as const,
      width: 2,
      colors: [color],
    },
    colors: [color],
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: color,
            opacity: 0.4,
          },
          {
            offset: 100,
            color: color,
            opacity: 0.1,
          },
        ],
      },
    },
    dataLabels: { enabled: false },
    xaxis: { labels: { show: false } },
    yaxis: { labels: { show: false } },
    grid: { show: false },
    tooltip: { enabled: false },
    series: [
      {
        name: "Data",
        data: data,
      },
    ],
  });

  const handleViewInvoice = (subscription: typeof subscriptions[0]) => {
    setSelectedSubscription(subscription);
    setInvoiceModalOpen(true);
  };

  const handleDownload = (subscription: typeof subscriptions[0]) => {
    // Handle download logic here
    console.log("Downloading invoice for:", subscription.subscriber);
  };

  const handleDeleteSubscription = (subscription: typeof subscriptions[0]) => {
    setSubscriptionToDelete(subscription.subscriber);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    // Handle delete logic here
    console.log("Deleting subscription:", subscriptionToDelete);
    setSubscriptionToDelete(null);
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Subscription"
        items={[
          { label: "Superadmin" },
          { label: "Subscription" },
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="border-b pb-3 mb-3">
              <div className="grid grid-cols-7 gap-4 items-center">
                <div className="col-span-4">
                  <p className="text-sm font-normal text-gray-600 mb-1">{stat.title}</p>
                  <h5 className="text-xl font-semibold">{stat.value}</h5>
                </div>
                <div className="col-span-3">
                  {mounted && (
                    <Chart
                      options={getChartOptions(stat.chartData, stat.chartColor)}
                      series={[{ name: "Data", data: stat.chartData }]}
                      type="line"
                      height={50}
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="flex">
              <p className="text-xs font-normal text-gray-600 flex items-center">
                <span className="text-[#F26522] text-xs flex items-center mr-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {stat.change}
                </span>
                from last week
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Subscription Table */}
      <Card>
        <div className="p-6 border-b flex items-center justify-between flex-wrap gap-3">
          <h5 className="text-lg font-semibold">Subscription List</h5>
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
                  {selectedPlan || "Select Plan"}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSelectedPlan("Advanced (Monthly)")}>Advanced (Monthly)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedPlan("Basic (Yearly)")}>Basic (Yearly)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedPlan("Enterprise (Monthly)")}>Enterprise (Monthly)</DropdownMenuItem>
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
                <TableHead>Subscriber</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Billing Cycle</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead>Expiring On</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscriptions.map((subscription) => (
                <TableRow key={subscription.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full border flex items-center justify-center bg-gray-100">
                        <img
                          src={subscription.logo}
                          alt={subscription.subscriber}
                          className="w-8 h-8"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                      <span className="font-medium">{subscription.subscriber}</span>
                    </div>
                  </TableCell>
                  <TableCell>{subscription.plan}</TableCell>
                  <TableCell>{subscription.billingCycle}</TableCell>
                  <TableCell>{subscription.paymentMethod}</TableCell>
                  <TableCell>{subscription.amount}</TableCell>
                  <TableCell>{subscription.createdDate}</TableCell>
                  <TableCell>{subscription.expiringOn}</TableCell>
                  <TableCell>
                    <Badge className="bg-[#03C95A] text-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-white mr-1 inline-block"></span>
                      {subscription.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleViewInvoice(subscription)}
                      >
                        <Receipt className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleDownload(subscription)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleDeleteSubscription(subscription)}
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
        itemName={subscriptionToDelete || undefined}
      />
      <ViewInvoiceModal
        open={invoiceModalOpen}
        onOpenChange={setInvoiceModalOpen}
        invoice={selectedSubscription ? {
          invoiceId: `INV${String(selectedSubscription.id).padStart(4, '0')}`,
          issueDate: selectedSubscription.createdDate,
          dueDate: selectedSubscription.expiringOn,
          companyName: selectedSubscription.subscriber,
          companyEmail: "example@example.com",
          plan: selectedSubscription.plan,
          billingCycle: selectedSubscription.billingCycle,
          createdDate: selectedSubscription.createdDate,
          expiringOn: selectedSubscription.expiringOn,
          amount: selectedSubscription.amount,
          paymentMethod: selectedSubscription.paymentMethod,
        } : null}
      />
    </div>
  );
}

