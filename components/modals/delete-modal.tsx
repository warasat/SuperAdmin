"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface DeleteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  itemName?: string;
}

export function DeleteModal({
  open,
  onOpenChange,
  onConfirm,
  title = "Confirm Delete",
  description = "You want to delete this item, this can't be undone once you delete.",
  itemName,
}: DeleteModalProps) {
  const handleConfirm = () => {
    onConfirm();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <div className="flex flex-col items-center text-center py-4">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
            <Trash2 className="h-8 w-8 text-red-600" />
          </div>
          <DialogHeader>
            <DialogTitle className="text-xl">{title}</DialogTitle>
            <DialogDescription className="pt-2">
              {itemName ? (
                <>
                  You want to delete <strong>{itemName}</strong>, this can't be undone once you delete.
                </>
              ) : (
                description
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-row gap-2 justify-center w-full pt-4">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43] hover:border-[#FE9F43]"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              className="bg-[#E70D0D] hover:bg-[#c00a0a] text-white"
            >
              Yes, Delete
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}

