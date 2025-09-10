"use client";

import { columns } from "@/components/column";
import { DataTable } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { LoadingState } from "@/components/loading-state";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useAgentFilters } from "../../hooks/use-agent-filters";
import { DataPagination } from "../componets/data-pagination";
import { useRouter } from "next/navigation";

export const AgentsView = () => {
  const router=useRouter();
  const trpc = useTRPC();
  const[filters,setFilters]=useAgentFilters()
  const { data } = useSuspenseQuery(trpc.agents.getMany.queryOptions({
    ...filters
  }));

  return (
    <div className="flex-1 pb-4 px-4 md:px-8 flex flex-col gap-y-4">
      <DataPagination
        page={filters.page}
        totalpages={data.totalPages}
        onPageChange={(page)=>setFilters({page})}
      
      />
      <DataTable onRowClick={(row)=>router.push(`/agents/${row.id}`)} data={data.items} columns={columns} />
      {
        data.items.length===0 &&(
          <EmptyState
           title="create your first agent" 
          description="create an agent to join your meeting.Each agent.Each agent will follow your instructions and can interact with participants during call"/>
        )
      }
    </div>
  );
};
export const ViewLoading = () => {
  return (
    <LoadingState title="loading agents" description="This may takes a few seconds" />
  );
};

export const ErrorView = () => {
  return (
    <ErrorState
      title="Error loading agents"
      description="Please try again later "
    />
  );
};
