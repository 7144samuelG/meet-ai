"use client";

import { DataTable } from "@/components/data-table";
import { ErrorState } from "@/components/error-state";
import { LoadingState } from "@/components/loading-state";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { columns } from "../components/column";
import { EmptyState } from "@/components/empty-state";

export const MeetinngView = () => {
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.meetings.getMany.queryOptions({}));
  return (
    <div className="flex-1 pb-4 px-4 md:px-8 flex flex-col gap-y-4">
      <DataTable data={data.items} columns={columns} />
       {
              data.items.length===0 &&(
                <EmptyState
                 title="create your first meeting" 
                description="schedule a meeeting to connect with others.Each meeting lets you collaborate,share ideas and interact with participats in real time"/>
              )
            }
    </div>
  );
};

export const ViewLoading = () => {
  return (
    <LoadingState
      title="loading meetings"
      description="This may takes a few seconds"
    />
  );
};

export const ErrorView = () => {
  return (
    <ErrorState
      title="Error loading meetings"
      description="Please try again later "
    />
  );
};
