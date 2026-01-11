"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface CompanyDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: {
    name: string;
    logo: string;
    email: string;
    url: string;
    phone?: string;
    website?: string;
    currency?: string;
    language?: string;
    address?: string;
    plan: string;
    planType: string;
    price: string;
    createdDate: string;
    expiringOn: string;
    status: string;
  } | null;
}

export function CompanyDetailModal({
  open,
  onOpenChange,
  company,
}: CompanyDetailModalProps) {
  if (!company) return null;

  const planMatch = company.plan.match(/^(.+?)\s*\((.+?)\)$/);
  const planName = planMatch ? planMatch[1] : company.plan.split(" ")[0];
  const planType = planMatch ? planMatch[2] : company.planType || "Monthly";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Company Detail</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border flex items-center justify-center bg-gray-100">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-10 h-10"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{company.name}</p>
                  <p className="text-sm text-gray-600">{company.email}</p>
                </div>
              </div>
              <Badge className={company.status === "Active" ? "bg-[#03C95A] text-white" : "bg-[#E70D0D] text-white"}>
                <span className="w-1.5 h-1.5 rounded-full bg-white mr-1 inline-block"></span>
                {company.status}
              </Badge>
            </div>
          </div>

          <div>
            <p className="text-gray-900 font-medium mb-4">Basic Info</p>
            <div className="border-b pb-4 mb-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-gray-600 mb-0">Account URL</p>
                  <p className="text-sm text-gray-900">{company.url}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0">Phone Number</p>
                  <p className="text-sm text-gray-900">{company.phone || "(163) 2459 315"}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0">Website</p>
                  <p className="text-sm text-gray-900">{company.website || "www.example.com"}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0">Currency</p>
                  <p className="text-sm text-gray-900">{company.currency || "United Stated Dollar (USD)"}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0">Language</p>
                  <p className="text-sm text-gray-900">{company.language || "English"}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-0">Address</p>
                  <p className="text-sm text-gray-900">{company.address || "3705 Lynn Avenue, Phelps, WI 54554"}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-gray-900 font-medium mb-4">Plan Details</p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-600 mb-0">Plan Name</p>
                <p className="text-sm text-gray-900">{planName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-0">Plan Type</p>
                <p className="text-sm text-gray-900">{planType}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-0">Price</p>
                <p className="text-sm text-gray-900">{company.price}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-0">Register Date</p>
                <p className="text-sm text-gray-900">{company.createdDate}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-0">Expiring On</p>
                <p className="text-sm text-gray-900">{company.expiringOn}</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

