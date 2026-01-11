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
import { Upload } from "lucide-react";

interface EditPlanModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plan: {
    name: string;
    type: string;
    price: string;
  } | null;
  onSave: (data: any) => void;
}

export function EditPlanModal({
  open,
  onOpenChange,
  plan,
  onSave,
}: EditPlanModalProps) {
  const [formData, setFormData] = useState({
    name: plan?.name || "",
    type: plan?.type || "Monthly",
    price: plan?.price || "",
  });

  React.useEffect(() => {
    if (plan) {
      setFormData({
        name: plan.name,
        type: plan.type,
        price: plan.price,
      });
    }
  }, [plan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Edit Plan</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 mb-4">
              <div className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center bg-gray-100">
                <Upload className="h-6 w-6 text-gray-400" />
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

            <div>
              <Label>Plan Name <span className="text-red-500">*</span></Label>
              <Select value={formData.name} onValueChange={(value) => setFormData({ ...formData, name: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Basic">Basic</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                  <SelectItem value="Premium">Premium</SelectItem>
                  <SelectItem value="Enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Plan Type <span className="text-red-500">*</span></Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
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
              <Label>Price <span className="text-red-500">*</span></Label>
              <Input
                type="text"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="$50"
                required
              />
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

