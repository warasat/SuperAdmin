"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, X } from "lucide-react";

interface EditCompanyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: {
    name: string;
    logo: string;
    email: string;
    url: string;
    phone?: string;
    website?: string;
    address?: string;
    plan: string;
    planType: string;
    currency?: string;
    language?: string;
    status: string;
  } | null;
  onSave: (data: any) => void;
}

export function EditCompanyModal({
  open,
  onOpenChange,
  company,
  onSave,
}: EditCompanyModalProps) {
  const [formData, setFormData] = useState({
    name: company?.name || "",
    email: company?.email || "",
    url: company?.url || "",
    phone: company?.phone || "",
    website: company?.website || "",
    address: company?.address || "",
    planName: company?.plan.split(" ")[0] || "",
    planType: company?.planType || "Monthly",
    currency: company?.currency || "USD",
    language: company?.language || "English",
    status: company?.status || "Active",
  });

  React.useEffect(() => {
    if (company) {
      const planMatch = company.plan.match(/^(.+?)\s*\((.+?)\)$/);
      setFormData({
        name: company.name,
        email: company.email,
        url: company.url,
        phone: company.phone || "",
        website: company.website || "",
        address: company.address || "",
        planName: planMatch ? planMatch[1] : company.plan.split(" ")[0],
        planType: planMatch ? planMatch[2] : company.planType || "Monthly",
        currency: company.currency || "USD",
        language: company.language || "English",
        status: company.status,
      });
    }
  }, [company]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Company</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 mb-4">
              <div className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center bg-gray-100">
                <img
                  src={company?.logo || "/assets/img/profiles/avatar-30.jpg"}
                  alt={company?.name}
                  className="w-14 h-14 rounded-full"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/assets/img/profiles/avatar-30.jpg";
                  }}
                />
              </div>
              <div className="flex-1">
                <h6 className="font-medium mb-1">Upload Profile Image</h6>
                <p className="text-xs text-gray-600 mb-2">Image should be below 4 mb</p>
                <div className="flex gap-2">
                  <Button type="button" size="sm" className="bg-[#F26522] hover:bg-[#FE9F43] text-white">
                    <Upload className="h-3 w-3 mr-1" />
                    Upload
                  </Button>
                  <Button type="button" variant="outline" size="sm">Cancel</Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Name <span className="text-red-500">*</span></Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Email Address</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label>Account URL</Label>
                <Input
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                />
              </div>
              <div>
                <Label>Phone Number <span className="text-red-500">*</span></Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Website</Label>
                <Input
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label>Address</Label>
                <Input
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div>
                <Label>Plan Name <span className="text-red-500">*</span></Label>
                <Select value={formData.planName} onValueChange={(value) => setFormData({ ...formData, planName: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                    <SelectItem value="Basic">Basic</SelectItem>
                    <SelectItem value="Enterprise">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Plan Type <span className="text-red-500">*</span></Label>
                <Select value={formData.planType} onValueChange={(value) => setFormData({ ...formData, planType: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Currency <span className="text-red-500">*</span></Label>
                <Select value={formData.currency} onValueChange={(value) => setFormData({ ...formData, currency: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="Euro">Euro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Language <span className="text-red-500">*</span></Label>
                <Select value={formData.language} onValueChange={(value) => setFormData({ ...formData, language: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Arabic">Arabic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43]"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-[#F26522] hover:bg-[#FE9F43] text-white">
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

