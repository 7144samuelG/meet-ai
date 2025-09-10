import { useTRPC } from "@/trpc/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MeetingGetOne } from "../../types";
import { meetingInsertSchema } from "../../server/schema";
import { useState } from "react";
import { CommandSelect } from "@/components/command-select";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { NewAgentDialog } from "@/modules/agents/ui/componets/new-agents-dialog";

interface Props {
  onSuccess?: (id?:string) => void;
  onCancel?: () => void;
  initialvalues?: MeetingGetOne;
}

export const MeetingForm = ({ onSuccess, onCancel, initialvalues }: Props) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const [agentSearch,setAgentSearch]=useState("");
  const[open,setOpen]=useState(false)
  const agents=useQuery(
    trpc.agents.getMany.queryOptions({
      pageSize:100,
      search:agentSearch
    })
  )

  const createMeeting = useMutation(
    trpc.meetings.create.mutationOptions({
      onSuccess: async(data) => {
       await queryClient.invalidateQueries(
            trpc.meetings.getMany.queryOptions({})
        );
        onSuccess?.(data.id)
      },
      onError: (error) => {
        toast.error(error.message)
      },
    })
  );
  const updateMeeting = useMutation(
    trpc.meetings.updatemeeting.mutationOptions({
      onSuccess: async() => {
       await queryClient.invalidateQueries(
            trpc.meetings.getMany.queryOptions({})
        );

        if(initialvalues){
            await queryClient.invalidateQueries(
                trpc.meetings.getOne.queryOptions({id:initialvalues.id})
            )
        };
        onSuccess?.()
      },
      onError: (error) => {
        toast.error(error.message)
      },
    })
  );
  const form = useForm<z.infer<typeof meetingInsertSchema>>({
    resolver: zodResolver(meetingInsertSchema),
    defaultValues: {
      name: initialvalues?.name ?? "",
      agentid: initialvalues?.agentid ?? "",
    },
  });

  const isEdit = initialvalues?.id;
  const isPending = createMeeting.isPending || updateMeeting.isPending;

  const onSubmit = (values: z.infer<typeof meetingInsertSchema>) => {
    if (isEdit) {
      updateMeeting.mutate({...values,id:initialvalues.id})
    } else {
      createMeeting.mutate(values);
    }
  };

  return (
    <>
    <NewAgentDialog open={open} onOpenChange={setOpen}/>
    <Form {...form}>
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
       
        <FormField
          name="name"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} placeholder="name" />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />
        <FormField
          name="agentid"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Agent</FormLabel>
              <FormControl>
                <CommandSelect  
                 options={(agents.data?.items??[]).map((agent)=>({
                  id:agent.id,
                  value:agent.id,
                  children:(
                    <div className="flex items-center gap-x-2">
                      <GeneratedAvatar 
                       seed={agent.name}
                       variant="botttsNeutral"
                       className="border size-6"
                      />
                      <span >{agent.name}</span>
                    </div>
                  )
                 }))}
                 onSelect={field.onChange}
                 onSearch={setAgentSearch}
                 value={field.value}
                 placeholder="select an agent"
                />
              </FormControl>
              <FormDescription>
                Not found what you&apos;re looking for?{""}
                <button type="button" className="text-primary hover:underline" onClick={()=>setOpen(true)}>create new agent</button>
              </FormDescription>
              <FormMessage/>
            </FormItem>
          )}
        />

        <div className="flex items-center gap-x-2">
            {
                onCancel &&(
                    <Button disabled={isPending} type="button" variant="ghost">Cancel</Button>
                )
            }

            <Button type="submit" disabled={isPending}>
                Submit
            </Button>
        </div>
      </form>
    </Form>
    </>
  );
};
