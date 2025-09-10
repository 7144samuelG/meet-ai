"use client";
import { Button } from "@/components/ui/button";
import { PlusIcon, XCircleIcon } from "lucide-react";
import { useState } from "react";
import { NewAgentDialog } from "./new-agents-dialog";
import { SearchFilters } from "./agents-search-filters";
import { useAgentFilters } from "../../hooks/use-agent-filters";
import { DEFAULT_PAGE } from "@/constants";

export const AgentsListHeader = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const[filter,setFilters]=useAgentFilters();

  const isFilteredModified=!!filter.search;
  const OnClearFilters=()=>{
    setFilters({
      search:"",
      page:DEFAULT_PAGE
    })
  }
  return (
    <>
      <NewAgentDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}/>
      <div className="px-4 py-4 md:px-8 flex flrx-col gap-y-4">
        <div className="flex itemscenter justify-between">
          <h5 className="font-medium text-xl">My Agents</h5>
          <Button onClick={()=>setIsDialogOpen(true)}>
            <PlusIcon />
            New Agent
          </Button>
        </div>
        <div className="flex items-center gap-2 p-1">
          <SearchFilters/>
          {
            isFilteredModified&&(
              <Button size="sm" onClick={OnClearFilters} variant="outline">
                <XCircleIcon/>
                Clear
              </Button>
            )
          }
        </div>
      </div>
    </>
  );
};
