import { auth } from "@/lib/auth";
import { LoadSearchParameters } from "@/modules/agents/params";
import { AgentsListHeader } from "@/modules/agents/ui/componets/list-header";
import {
  AgentsView,
  ErrorView,
  ViewLoading,
} from "@/modules/agents/ui/view/agents-view";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SearchParams } from "nuqs";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

interface Props{
  searchparams:Promise<SearchParams>
}

const Agents = async ({searchparams}:Props) => {
     
   const params=await LoadSearchParameters(searchparams);
   const session=await auth.api.getSession({
      headers:await headers()
    });
    if(!session){
      redirect("/sign-in")
    }
  const queryClient = getQueryClient();

  void queryClient.prefetchQuery(trpc.agents.getMany.queryOptions({
    ...params
  }));
  return (
    <>
      <AgentsListHeader />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Suspense fallback={<ViewLoading />}>
          <ErrorBoundary fallback={<ErrorView />}>
            <AgentsView />
          </ErrorBoundary>
        </Suspense>
      </HydrationBoundary>
    </>
  );
};
export default Agents;
