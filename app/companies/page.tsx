"use client";

import React, { useState } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Building, Download, Plus, Eye, Edit, Trash2, Calendar, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { DeleteModal } from "@/components/modals/delete-modal";
import { CompanyDetailModal } from "@/components/modals/company-detail-modal";
import { EditCompanyModal } from "@/components/modals/edit-company-modal";

export default function CompaniesPage() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [sortBy, setSortBy] = useState("Last 7 Days");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<typeof companies[0] | null>(null);

  const stats = [
    {
      title: "Total Companies",
      value: "950",
      icon: Building,
      bgColor: "bg-[#F26522]",
    },
    {
      title: "Active Companies",
      value: "920",
      icon: Building,
      bgColor: "bg-[#03C95A]",
    },
    {
      title: "Inactive Companies",
      value: "30",
      icon: Building,
      bgColor: "bg-[#E70D0D]",
    },
    {
      title: "Company Location",
      value: "180",
      icon: Building,
      bgColor: "bg-[#1B84FF]",
    },
  ];

  const companies = [
    {
      id: 1,
      name: "BrightWave Innovations",
      email: "michael@example.com",
      url: "bwi.example.com",
      plan: "Advanced (Monthly)",
      date: "12 Sep 2024",
      status: "Active",
      logo: "/assets/img/company/company-01.svg",
    },
    {
      id: 2,
      name: "Stellar Dynamics",
      email: "sophie@example.com",
      url: "sd.example.com",
      plan: "Basic (Yearly)",
      date: "24 Oct 2024",
      status: "Active",
      logo: "/assets/img/company/company-02.svg",
    },
    {
      id: 3,
      name: "Quantum Nexus",
      email: "cameron@example.com",
      url: "qn.example.com",
      plan: "Advanced (Monthly)",
      date: "18 Feb 2024",
      status: "Active",
      logo: "/assets/img/company/company-03.svg",
    },
    {
      id: 4,
      name: "EcoVision Enterprises",
      email: "doris@example.com",
      url: "eve.example.com",
      plan: "Advanced (Monthly)",
      date: "17 Oct 2024",
      status: "Active",
      logo: "/assets/img/company/company-04.svg",
    },
    {
      id: 5,
      name: "Aurora Technologies",
      email: "thomas@example.com",
      url: "at.example.com",
      plan: "Enterprise (Monthly)",
      date: "20 Jul 2024",
      status: "Active",
      logo: "/assets/img/company/company-05.svg",
    },
  ];

  const handleViewCompany = (company: typeof companies[0]) => {
    setSelectedCompany(company);
    setViewModalOpen(true);
  };

  const handleEditCompany = (company: typeof companies[0]) => {
    setSelectedCompany(company);
    setEditModalOpen(true);
  };

  const handleDeleteCompany = (company: typeof companies[0]) => {
    setCompanyToDelete(company.name);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    // Handle delete logic here
    console.log("Deleting company:", companyToDelete);
    setCompanyToDelete(null);
  };

  const handleSaveCompany = (data: any) => {
    // Handle save logic here
    console.log("Saving company:", data);
    setSelectedCompany(null);
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Companies"
        items={[
          { label: "Application" },
          { label: "Companies List" },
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
            <Button className="bg-[#F26522] hover:bg-[#FE9F43] text-white">
              <Plus className="mr-2 h-4 w-4" />
              Add Company
            </Button>
          </div>
        }
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">{stat.title}</p>
                  <h4 className="text-2xl font-bold">{stat.value}</h4>
                </div>
                <div className={`${stat.bgColor} rounded-lg p-3`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Companies Table */}
      <Card>
        <div className="p-6 border-b flex items-center justify-between flex-wrap gap-3">
          <h5 className="text-lg font-semibold">Companies List</h5>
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
                <DropdownMenuItem onClick={() => setSelectedPlan("Advanced")}>Advanced</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedPlan("Basic")}>Basic</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedPlan("Enterprise")}>Enterprise</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43]">
                  Select Status
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Active</DropdownMenuItem>
                <DropdownMenuItem>Inactive</DropdownMenuItem>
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
                <TableHead>Company Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Account URL</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companies.map((company) => (
                <TableRow key={company.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full border flex items-center justify-center bg-gray-100">
                        <img
                          src={company.logo}
                          alt={company.name}
                          className="w-8 h-8"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                      <span className="font-medium">{company.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{company.email}</TableCell>
                  <TableCell>{company.url}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-between">
                      <span className="mr-2">{company.plan}</span>
                      <Badge className="bg-purple-100 text-purple-700 text-xs">Upgrade</Badge>
                    </div>
                  </TableCell>
                  <TableCell>{company.date}</TableCell>
                  <TableCell>
                    <Badge className="bg-[#03C95A] text-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-white mr-1 inline-block"></span>
                      {company.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleViewCompany(company)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleEditCompany(company)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                        onClick={() => handleDeleteCompany(company)}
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
        itemName={companyToDelete || undefined}
      />
      <CompanyDetailModal
        open={viewModalOpen}
        onOpenChange={setViewModalOpen}
        company={selectedCompany ? {
          name: selectedCompany.name,
          logo: selectedCompany.logo,
          email: selectedCompany.email,
          url: selectedCompany.url,
          plan: selectedCompany.plan,
          planType: selectedCompany.plan.split(" ")[1]?.replace(/[()]/g, "") || "Monthly",
          price: "$200",
          createdDate: selectedCompany.date,
          expiringOn: "11 Oct 2024",
          status: selectedCompany.status,
        } : null}
      />
      <EditCompanyModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        company={selectedCompany ? {
          name: selectedCompany.name,
          logo: selectedCompany.logo,
          email: selectedCompany.email,
          url: selectedCompany.url,
          plan: selectedCompany.plan,
          planType: selectedCompany.plan.split(" ")[1]?.replace(/[()]/g, "") || "Monthly",
          status: selectedCompany.status,
        } : null}
        onSave={handleSaveCompany}
      />
    </div>
  );
}

