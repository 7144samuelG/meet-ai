"use client";

import { ErrorState } from "@/components/error-state";
import { LoadingState } from "@/components/loading-state";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";

export const AgentsView = () => {
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.agents.getMany.queryOptions());

  return <div className="">{data}</div>;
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
