"use client";

import React, { useEffect, useState } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building, TrendingUp, Users, DollarSign, Calendar, LayoutGrid, UsersRound, Briefcase } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = [
    {
      title: "Total Companies",
      value: "5468",
      change: "+19.01%",
      changeType: "success",
      icon: Building,
      bgColor: "bg-[#212529]",
      barData: "5,10,7,5,10,7,5",
    },
    {
      title: "Active Companies",
      value: "4598",
      change: "-12%",
      changeType: "danger",
      icon: LayoutGrid,
      bgColor: "bg-[#212529]",
      barData: "5,3,7,6,3,10,5",
    },
    {
      title: "Total Subscribers",
      value: "3698",
      change: "+6%",
      changeType: "success",
      icon: UsersRound,
      bgColor: "bg-[#212529]",
      barData: "8,10,10,8,8,10,8",
    },
    {
      title: "Total Earnings",
      value: "$89,878,58",
      change: "-16%",
      changeType: "danger",
      icon: Briefcase,
      bgColor: "bg-[#212529]",
      barData: "5,10,7,5,10,7,5",
    },
  ];

  const recentTransactions = [
    {
      id: 1,
      company: "Stellar Dynamics",
      invoice: "#12457",
      date: "14 Jan 2025",
      amount: "+$245",
      plan: "Basic (Monthly)",
      logo: "/assets/img/company/company-02.svg",
    },
    {
      id: 2,
      company: "Quantum Nexus",
      invoice: "#65974",
      date: "14 Jan 2025",
      amount: "+$395",
      plan: "Enterprise (Yearly)",
      logo: "/assets/img/company/company-03.svg",
    },
    {
      id: 3,
      company: "Aurora Technologies",
      invoice: "#22457",
      date: "14 Jan 2025",
      amount: "+$145",
      plan: "Advanced (Monthly)",
      logo: "/assets/img/company/company-05.svg",
    },
    {
      id: 4,
      company: "TerraFusion Energy",
      invoice: "#43412",
      date: "14 Jan 2025",
      amount: "+$145",
      plan: "Enterprise (Monthly)",
      logo: "/assets/img/company/company-07.svg",
    },
    {
      id: 5,
      company: "Epicurean Delights",
      invoice: "#43567",
      date: "14 Jan 2025",
      amount: "+$977",
      plan: "Premium (Yearly)",
      logo: "/assets/img/company/company-08.svg",
    },
  ];

  const recentlyRegistered = [
    {
      id: 1,
      company: "Pitch",
      plan: "Basic (Monthly)",
      users: "150 Users",
      domain: "pitch.example.com",
      logo: "/assets/img/icons/company-icon-11.svg",
    },
    {
      id: 2,
      company: "Initech",
      plan: "Enterprise (Yearly)",
      users: "200 Users",
      domain: "initech.example.com",
      logo: "/assets/img/icons/company-icon-12.svg",
    },
    {
      id: 3,
      company: "Umbrella Corp",
      plan: "Advanced (Monthly)",
      users: "129 Users",
      domain: "umbcorp.example.com",
      logo: "/assets/img/icons/company-icon-13.svg",
    },
    {
      id: 4,
      company: "Capital Partners",
      plan: "Enterprise (Monthly)",
      users: "103 Users",
      domain: "capitalpart.example.com",
      logo: "/assets/img/icons/company-icon-14.svg",
    },
    {
      id: 5,
      company: "Massive Dynamic",
      plan: "Premium (Yearly)",
      users: "108 Users",
      domain: "msdynamic.example.com",
      logo: "/assets/img/icons/company-icon-15.svg",
    },
  ];

  const expiredPlans = [
    {
      id: 1,
      company: "Silicon Corp",
      expiredDate: "Expired : 10 Apr 2025",
      plan: "Basic (Monthly)",
      logo: "/assets/img/icons/company-icon-16.svg",
    },
    {
      id: 2,
      company: "Hubspot",
      expiredDate: "Expired : 12 Jun 2025",
      plan: "Enterprise (Yearly)",
      logo: "/assets/img/icons/company-icon-14.svg",
    },
    {
      id: 3,
      company: "Licon Industries",
      expiredDate: "Expired : 16 Jun 2025",
      plan: "Advanced (Monthly)",
      logo: "/assets/img/icons/company-icon-18.svg",
    },
    {
      id: 4,
      company: "TerraFusion Energy",
      expiredDate: "Expired : 12 May 2025",
      plan: "Enterprise (Monthly)",
      logo: "/assets/img/company/company-07.svg",
    },
    {
      id: 5,
      company: "Epicurean Delights",
      expiredDate: "Expired : 15 May 2025",
      plan: "Premium (Yearly)",
      logo: "/assets/img/company/company-08.svg",
    },
  ];

  const requestPlans = [
    {
      id: 1,
      company: "Silicon Corp",
      domain: "silicon.example.com",
      logo: "/assets/img/icons/company-icon-16.svg",
    },
    {
      id: 2,
      company: "Hubspot",
      domain: "hubspot.example.com",
      logo: "/assets/img/icons/company-icon-14.svg",
    },
    {
      id: 3,
      company: "Licon Industries",
      domain: "licon.example.com",
      logo: "/assets/img/icons/company-icon-18.svg",
    },
    {
      id: 4,
      company: "TerraFusion Energy",
      domain: "fusion.example.com",
      logo: "/assets/img/company/company-07.svg",
    },
    {
      id: 5,
      company: "Epicurean Delights",
      domain: "epicuran.example.com",
      logo: "/assets/img/company/company-08.svg",
    },
  ];

  // Company Chart Options
  const companyChartOptions: any = {
    chart: {
      type: "area" as const,
      height: 200,
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 100],
      },
    },
    colors: ["#F26522"],
    dataLabels: { enabled: false },
    xaxis: { labels: { show: false } },
    yaxis: { labels: { show: false } },
    grid: { show: false },
    tooltip: { theme: "light" },
    series: [
      {
        name: "Companies",
        data: [10, 15, 12, 18, 20, 15, 22],
      },
    ],
  };

  // Revenue Chart Options
  const revenueChartOptions: any = {
    chart: {
      type: "line" as const,
      height: 250,
      toolbar: { show: false },
    },
    stroke: {
      curve: "smooth",
      width: 3,
    },
    colors: ["#F26522"],
    dataLabels: { enabled: false },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      labels: { style: { colors: "#6B7280", fontSize: "12px" } },
    },
    yaxis: {
      labels: { style: { colors: "#6B7280", fontSize: "12px" } },
    },
    grid: {
      borderColor: "#E5E7EB",
      strokeDashArray: 4,
    },
    tooltip: { theme: "light" },
    series: [
      {
        name: "Revenue",
        data: [30000, 35000, 32000, 40000, 38000, 42000, 45000, 44000, 46000, 48000, 50000, 52000],
      },
    ],
  };

  // Top Plans Chart Options (Donut)
  const topPlansChartOptions: any = {
    chart: {
      type: "donut" as const,
      height: 200,
      toolbar: { show: false },
    },
    colors: ["#F26522", "#F59E0B", "#3B82F6"],
    labels: ["Basic", "Premium", "Enterprise"],
    dataLabels: { enabled: false },
    legend: { show: false },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
        },
      },
    },
    series: [60, 20, 20],
  };

  // Mini Bar Chart Component
  const MiniBarChart = ({ data }: { data: string }) => {
    const values = data.split(",").map(Number);
    const max = Math.max(...values);
    
    return (
      <div className="flex items-end gap-0.5 h-12 w-20">
        {values.map((value, index) => (
          <div
            key={index}
            className="flex-1 bg-[#F26522] rounded-t"
            style={{ height: `${(value / max) * 100}%` }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Dashboard"
        items={[
          { label: "Superadmin" },
          { label: "Dashboard" },
        ]}
        actions={
          <div className="flex items-center gap-2">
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
          </div>
        }
      />

      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-lg p-6 mb-4" style={{ background: "linear-gradient(90deg, #FF6F28 0%, #FF5325 100%)" }}>
        <div className="relative z-10 flex items-center justify-between flex-wrap">
          <div className="mb-3">
            <h2 className="mb-1 text-2xl font-semibold text-white">Welcome Back, Adrian</h2>
            <p className="text-light text-white/90">14 New Companies Subscribed Today !!!</p>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/companies">
              <Button className="bg-[#212529] hover:bg-[#3B3F42] text-white border-0">
                Companies
              </Button>
            </Link>
            <Link href="/packages">
              <Button variant="outline" className="bg-white hover:bg-gray-50 text-gray-900 border-white hover:border-gray-200">
                All Packages
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
          <img src="/assets/img/bg/welcome-bg-02.svg" alt="" className="absolute top-0 right-0 w-64 h-auto" />
          <img src="/assets/img/bg/welcome-bg-03.svg" alt="" className="absolute bottom-0 left-0 w-64 h-auto" />
          <img src="/assets/img/bg/welcome-bg-01.svg" alt="" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-auto" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className={`${stat.bgColor} rounded-lg p-3`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <Badge
                  className={
                    stat.changeType === "success"
                      ? "bg-[#03C95A] text-white"
                      : "bg-[#E70D0D] text-white"
                  }
                >
                  {stat.change}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-1">{stat.value}</h2>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                </div>
                <MiniBarChart data={stat.barData} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Companies Chart */}
        <div className="lg:col-span-3">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4 flex-wrap">
              <h5 className="text-lg font-semibold mb-2">Companies</h5>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43] mb-2">
                    <Calendar className="mr-1 h-4 w-4" />
                    This Week
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>This Month</DropdownMenuItem>
                  <DropdownMenuItem>This Week</DropdownMenuItem>
                  <DropdownMenuItem>Today</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="h-[200px]">
              {mounted && <Chart options={companyChartOptions} series={companyChartOptions.series} type="area" height={200} />}
            </div>
            <p className="text-sm mt-4 flex items-center">
              <Badge className="bg-[#03C95A] text-white mr-2">+6%</Badge>
              5 Companies from last month
            </p>
          </Card>
        </div>

        {/* Revenue Chart */}
        <div className="lg:col-span-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4 flex-wrap">
              <h5 className="text-lg font-semibold mb-2">Revenue</h5>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43] mb-2">
                    <Calendar className="mr-1 h-4 w-4" />
                    2025
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>2024</DropdownMenuItem>
                  <DropdownMenuItem>2025</DropdownMenuItem>
                  <DropdownMenuItem>2023</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="mb-4">
              <h5 className="text-xl font-semibold mb-1">$45787</h5>
              <p className="text-sm">
                <span className="text-[#03C95A] font-bold">+40%</span> increased from last year
              </p>
            </div>
            <div className="h-[250px]">
              {mounted && <Chart options={revenueChartOptions} series={revenueChartOptions.series} type="line" height={250} />}
            </div>
          </Card>
        </div>

        {/* Top Plans Chart */}
        <div className="lg:col-span-3">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4 flex-wrap">
              <h5 className="text-lg font-semibold mb-2">Top Plans</h5>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43] mb-2">
                    <Calendar className="mr-1 h-4 w-4" />
                    This Month
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>This Month</DropdownMenuItem>
                  <DropdownMenuItem>This Week</DropdownMenuItem>
                  <DropdownMenuItem>Today</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="h-[200px] flex items-center justify-center">
              {mounted && <Chart options={topPlansChartOptions} series={topPlansChartOptions.series} type="donut" height={200} />}
            </div>
            <div className="space-y-2 mt-4">
              <div className="flex items-center justify-between">
                <p className="text-sm flex items-center">
                  <span className="w-2 h-2 rounded-full bg-[#F26522] mr-2"></span>
                  Basic
                </p>
                <p className="text-sm font-medium text-gray-600">60%</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm flex items-center">
                  <span className="w-2 h-2 rounded-full bg-[#F59E0B] mr-2"></span>
                  Premium
                </p>
                <p className="text-sm font-medium text-gray-600">20%</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm flex items-center">
                  <span className="w-2 h-2 rounded-full bg-[#3B82F6] mr-2"></span>
                  Enterprise
                </p>
                <p className="text-sm font-medium text-gray-600">20%</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Transactions, Recently Registered, and Recent Plan Expired */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Transactions */}
        <div className="lg:col-span-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4 flex-wrap">
              <h5 className="text-lg font-semibold mb-2">Recent Transactions</h5>
              <Link href="/purchase-transaction">
                <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43] mb-2">
                  View All
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between flex-wrap">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <img
                        src={transaction.logo}
                        alt={transaction.company}
                        className="w-8 h-8"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h6 className="font-medium text-sm truncate">{transaction.company}</h6>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <span className="text-blue-500">{transaction.invoice}</span>
                        <span className="w-1 h-1 rounded-full bg-[#F26522]"></span>
                        {transaction.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right mb-2">
                    <h6 className="font-semibold text-sm">{transaction.amount}</h6>
                    <p className="text-xs text-gray-500">{transaction.plan}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recently Registered */}
        <div className="lg:col-span-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4 flex-wrap">
              <h5 className="text-lg font-semibold mb-2">Recently Registered</h5>
              <Link href="/companies">
                <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43] mb-2">
                  View All
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {recentlyRegistered.map((company) => (
                <div key={company.id} className="flex items-center justify-between flex-wrap">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <img
                        src={company.logo}
                        alt={company.company}
                        className="w-8 h-8"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h6 className="font-medium text-sm truncate">{company.company}</h6>
                      <p className="text-xs text-gray-500">{company.plan}</p>
                    </div>
                  </div>
                  <div className="text-right mb-2">
                    <p className="text-xs mb-1">{company.users}</p>
                    <h6 className="text-xs font-normal">{company.domain}</h6>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Plan Expired */}
        <div className="lg:col-span-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4 flex-wrap">
              <h5 className="text-lg font-semibold mb-2">Recent Plan Expired</h5>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43] mb-2">
                    Expired
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Expired</DropdownMenuItem>
                  <DropdownMenuItem>Request</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <Tabs defaultValue="expired" className="w-full">
              <TabsList className="hidden">
                <TabsTrigger value="expired">Expired</TabsTrigger>
                <TabsTrigger value="request">Request</TabsTrigger>
              </TabsList>
              <TabsContent value="expired" className="space-y-4 mt-0">
                {expiredPlans.map((plan) => (
                  <div key={plan.id} className="flex items-center justify-between flex-wrap">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                        <img
                          src={plan.logo}
                          alt={plan.company}
                          className="w-8 h-8"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h6 className="font-medium text-sm truncate">{plan.company}</h6>
                        <p className="text-xs text-gray-500">{plan.expiredDate}</p>
                      </div>
                    </div>
                    <div className="text-right mb-2">
                      <a href="#" className="text-blue-500 text-xs underline block mb-1">Send Reminder</a>
                      <p className="text-xs text-gray-500">{plan.plan}</p>
                    </div>
                  </div>
                ))}
              </TabsContent>
              <TabsContent value="request" className="space-y-4 mt-0">
                {requestPlans.map((plan) => (
                  <div key={plan.id} className="flex items-center justify-between flex-wrap">
                    <div className="flex items-center gap-3 mb-2 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                        <img
                          src={plan.logo}
                          alt={plan.company}
                          className="w-8 h-8"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h6 className="font-medium text-sm truncate">{plan.company}</h6>
                        <p className="text-xs text-blue-500 truncate">{plan.domain}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <a href="#" className="text-green-500 text-xs font-medium underline">Approve</a>
                      <a href="#" className="text-red-500 text-xs font-medium underline">Reject</a>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}