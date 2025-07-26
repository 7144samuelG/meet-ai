"use client";

import { columns } from "@/components/column";
import { DataTable } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { LoadingState } from "@/components/loading-state";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";

export const AgentsView = () => {
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.agents.getMany.queryOptions({}));

  return (
    <div className="flex-1 pb-4 px-4 md:px-8 flex flex-col gap-y-4">
      <DataTable data={data} columns={columns} />
      {
        data.length===0 &&(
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
    <LoadingState title="loading" description="This may takes a few seconds" />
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
