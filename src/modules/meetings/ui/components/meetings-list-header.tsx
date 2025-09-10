"use client";
import { Button } from "@/components/ui/button";
import { PlusIcon, XCircleIcon } from "lucide-react";
import { NewMeetingDialog } from "./new-meeting-dialog";
import { useState } from "react";

export const MeetingListHeader = () => {
  const[isDialogOpen,setIsDialogOpen]=useState(false)
  return (
    <>
    <NewMeetingDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}/>
      <div className="px-4 py-4 md:px-8 flex flrx-col gap-y-4">
        <div className="flex itemscenter justify-between">
          <h5 className="font-medium text-xl">My Meetings</h5>
          <Button onClick={()=>setIsDialogOpen(true)}>
            <PlusIcon />
            New Meeting
          </Button>
        </div>
        <div className="flex items-center gap-2 p-1">
        
        </div>
      </div>
    </>
  );
};
