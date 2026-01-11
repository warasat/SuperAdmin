"use client";

import React, { useState } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Download, Eye, Trash2, Calendar, ChevronDown, CheckCircle2, Clock, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { DeleteModal } from "@/components/modals/delete-modal";
import { DomainDetailModal } from "@/components/modals/domain-detail-modal";

export default function DomainPage() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [sortBy, setSortBy] = useState("Last 7 Days");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<{
    name: string;
    logo: string;
    domainUrl: string;
    plan: string;
    planType: string;
    price: string;
    createdDate: string;
    expiringOn: string;
    status: "Approved" | "Pending" | "Rejected";
  } | null>(null);
  const [domainToDelete, setDomainToDelete] = useState<string | null>(null);

  const domains = [
    {
      id: 1,
      name: "BrightWave Innovations",
      logo: "/assets/img/company/company-01.svg",
      domainUrl: "bwi.example.com",
      plan: "Advanced (Monthly)",
      createdDate: "12 Sep 2024",
      status: "Approved",
      price: "$200",
      expiringOn: "11 Oct 2024",
    },
    {
      id: 2,
      name: "Stellar Dynamics",
      logo: "/assets/img/company/company-02.svg",
      domainUrl: "sd.example.com",
      plan: "Basic (Yearly)",
      createdDate: "24 Oct 2024",
      status: "Pending",
      price: "$600",
      expiringOn: "23 Oct 2025",
    },
    {
      id: 3,
      name: "Quantum Nexus",
      logo: "/assets/img/company/company-03.svg",
      domainUrl: "qn.example.com",
      plan: "Advanced (Monthly)",
      createdDate: "18 Feb 2024",
      status: "Rejected",
      price: "$200",
      expiringOn: "17 Mar 2024",
    },
    {
      id: 4,
      name: "EcoVision Enterprises",
      logo: "/assets/img/company/company-04.svg",
      domainUrl: "eve.example.com",
      plan: "Advanced (Monthly)",
      createdDate: "17 Oct 2024",
      status: "Approved",
      price: "$200",
      expiringOn: "16 Nov 2024",
    },
    {
      id: 5,
      name: "Aurora Technologies",
      logo: "/assets/img/company/company-05.svg",
      domainUrl: "at.example.com",
      plan: "Enterprise (Monthly)",
      createdDate: "20 Jul 2024",
      status: "Approved",
      price: "$400",
      expiringOn: "19 Aug 2024",
    },
    {
      id: 6,
      name: "BlueSky Ventures",
      logo: "/assets/img/company/company-06.svg",
      domainUrl: "bsv.example.com",
      plan: "Advanced (Monthly)",
      createdDate: "10 Apr 2024",
      status: "Pending",
      price: "$200",
      expiringOn: "19 Aug 2024",
    },
    {
      id: 7,
      name: "TerraFusion Energy",
      logo: "/assets/img/company/company-07.svg",
      domainUrl: "tfe.example.com",
      plan: "Enterprise (Yearly)",
      createdDate: "29 Aug 2024",
      status: "Approved",
      price: "$4800",
      expiringOn: "28 Aug 2025",
    },
    {
      id: 8,
      name: "UrbanPulse Design",
      logo: "/assets/img/company/company-08.svg",
      domainUrl: "upd.example.com",
      plan: "Basic (Monthly)",
      createdDate: "22 Feb 2024",
      status: "Rejected",
      price: "$50",
      expiringOn: "22 Mar 2024",
    },
    {
      id: 9,
      name: "Nimbus Networks",
      logo: "/assets/img/company/company-09.svg",
      domainUrl: "nn.example.com",
      plan: "Basic (Yearly)",
      createdDate: "03 Nov 2024",
      status: "Approved",
      price: "$600",
      expiringOn: "02 Nov 2025",
    },
    {
      id: 10,
      name: "Epicurean Delights",
      logo: "/assets/img/company/company-10.svg",
      domainUrl: "ed.example.com",
      plan: "Advanced (Monthly)",
      createdDate: "17 Dec 2024",
      status: "Approved",
      price: "$200",
      expiringOn: "16 Jan 2025",
    },
  ];

  const handleViewDomain = (domain: typeof domains[0]) => {
    const planParts = domain.plan.split(" ");
    const planName = planParts[0];
    const planType = planParts.slice(1).join(" ").replace(/[()]/g, "");
    
    setSelectedDomain({
      name: domain.name,
      logo: domain.logo,
      domainUrl: domain.domainUrl,
      plan: domain.plan,
      planType: planType,
      price: domain.price,
      createdDate: domain.createdDate,
      expiringOn: domain.expiringOn,
      status: domain.status as "Approved" | "Pending" | "Rejected",
    });
    setViewModalOpen(true);
  };

  const handleDeleteDomain = (domain: typeof domains[0]) => {
    setDomainToDelete(domain.name);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    // Handle delete logic here
    console.log("Deleting domain:", domainToDelete);
    setDomainToDelete(null);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Approved":
        return (
          <Badge className="bg-[#03C95A] text-white">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Approved
          </Badge>
        );
      case "Pending":
        return (
          <Badge className="bg-[#1B84FF] text-white">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "Rejected":
        return (
          <Badge className="bg-[#E70D0D] text-white">
            <X className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Domain"
        items={[
          { label: "Superadmin" },
          { label: "Domain List" },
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

      {/* Domain Table */}
      <Card>
        <div className="p-6 border-b flex items-center justify-between flex-wrap gap-3">
          <h5 className="text-lg font-semibold">Domain List</h5>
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
                <DropdownMenuItem onClick={() => setSelectedPlan("Monthly")}>Monthly</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedPlan("Yearly")}>Yearly</DropdownMenuItem>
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
                <DropdownMenuItem onClick={() => setSelectedStatus("Approved")}>Approved</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedStatus("Pending")}>Pending</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedStatus("Rejected")}>Rejected</DropdownMenuItem>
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
                <TableHead>Name</TableHead>
                <TableHead>Domain URL</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {domains.map((domain) => (
                <TableRow key={domain.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full border flex items-center justify-center bg-gray-100">
                        <img
                          src={domain.logo}
                          alt={domain.name}
                          className="w-8 h-8"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                      <span className="font-medium">{domain.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{domain.domainUrl}</TableCell>
                  <TableCell>{domain.plan}</TableCell>
                  <TableCell>{domain.createdDate}</TableCell>
                  <TableCell>{getStatusBadge(domain.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleViewDomain(domain)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleDeleteDomain(domain)}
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
        itemName={domainToDelete || undefined}
      />
      <DomainDetailModal
        open={viewModalOpen}
        onOpenChange={setViewModalOpen}
        domain={selectedDomain}
      />
    </div>
  );
}

