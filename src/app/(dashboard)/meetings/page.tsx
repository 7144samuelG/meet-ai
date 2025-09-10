import { auth } from "@/lib/auth";
import { MeetingListHeader } from "@/modules/meetings/ui/components/meetings-list-header";
import {
  ErrorView,
  MeetinngView,
  ViewLoading,
} from "@/modules/meetings/ui/views/meeting-view";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

const Meetings = async() => {
  const session=await auth.api.getSession({
      headers:await headers()
    });
    if(!session){
       redirect("/sign-in")
     }
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(trpc.meetings.getMany.queryOptions({}));

  return (
    <>
      <MeetingListHeader />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Suspense fallback={<ViewLoading />}>
          <ErrorBoundary fallback={<ErrorView />}>
            <MeetinngView />
          </ErrorBoundary>
        </Suspense>
      </HydrationBoundary>
    </>
  );
};

export default Meetings;
