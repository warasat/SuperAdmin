"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, X } from "lucide-react";

interface DomainDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  domain: {
    name: string;
    logo: string;
    domainUrl: string;
    plan: string;
    planType: string;
    price: string;
    createdDate: string;
    expiringOn: string;
    status: "Approved" | "Pending" | "Rejected";
  } | null;
}

export function DomainDetailModal({
  open,
  onOpenChange,
  domain,
}: DomainDetailModalProps) {
  if (!domain) return null;

  const getStatusBadge = () => {
    switch (domain.status) {
      case "Approved":
        return (
          <Badge className="bg-[#03C95A] text-white ml-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white mr-1 inline-block"></span>
            Approved
          </Badge>
        );
      case "Pending":
        return (
          <Badge className="bg-[#1B84FF] text-white ml-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white mr-1 inline-block"></span>
            Pending
          </Badge>
        );
      case "Rejected":
        return (
          <Badge className="bg-[#E70D0D] text-white ml-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white mr-1 inline-block"></span>
            Rejected
          </Badge>
        );
    }
  };

  const planMatch = domain.plan.match(/^(.+?)\s*\((.+?)\)$/);
  const planName = planMatch ? planMatch[1] : domain.plan.split(" ")[0];
  const planType = planMatch ? planMatch[2] : domain.planType || "Monthly";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            Domain Detail
            {getStatusBadge()}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="p-3 bg-gray-50 rounded-lg mb-4">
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
              <div>
                <h6 className="font-medium text-sm">{domain.name}</h6>
              </div>
              {domain.status === "Pending" && (
                <div className="ml-auto flex gap-2">
                  <Badge className="bg-[#03C95A] text-white cursor-pointer hover:bg-[#02b04a]">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Approve
                  </Badge>
                  <Badge className="bg-[#E70D0D] text-white cursor-pointer hover:bg-[#c00a0a]">
                    <X className="h-3 w-3 mr-1" />
                    Reject
                  </Badge>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <span className="text-xs text-gray-600">Plan Name</span>
              <h6 className="font-normal text-sm mt-1">{planName}</h6>
            </div>
            <div>
              <span className="text-xs text-gray-600">Plan Type</span>
              <h6 className="font-normal text-sm mt-1">{planType}</h6>
            </div>
            <div>
              <span className="text-xs text-gray-600">Account URL</span>
              <h6 className="font-normal text-sm mt-1">{domain.domainUrl}</h6>
            </div>
            <div>
              <span className="text-xs text-gray-600">Price</span>
              <h6 className="font-normal text-sm mt-1">{domain.price}</h6>
            </div>
            <div>
              <span className="text-xs text-gray-600">Register Date</span>
              <h6 className="font-normal text-sm mt-1">{domain.createdDate}</h6>
            </div>
            <div>
              <span className="text-xs text-gray-600">Expiring On</span>
              <h6 className="font-normal text-sm mt-1">{domain.expiringOn}</h6>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

