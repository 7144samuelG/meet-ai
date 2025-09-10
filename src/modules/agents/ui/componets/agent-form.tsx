import { useTRPC } from "@/trpc/client";
import { GetAgentOne } from "../../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import z from "zod";
import { agentsInsertSchema } from "../../schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Props {
  onSuccess?: () => void;
  onCancel?: () => void;
  initialvalues?: GetAgentOne;
}

export const AgentForm = ({ onSuccess, onCancel, initialvalues }: Props) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const createAgent = useMutation(
    trpc.agents.create.mutationOptions({
      onSuccess: async() => {
       await queryClient.invalidateQueries(
            trpc.agents.getMany.queryOptions({})
        );
        onSuccess?.()
      },
      onError: (error) => {
        toast.error(error.message)
      },
    })
  );
  const updateAgent = useMutation(
    trpc.agents.updateagent.mutationOptions({
      onSuccess: async() => {
       await queryClient.invalidateQueries(
            trpc.agents.getMany.queryOptions({})
        );

        if(initialvalues){
            await queryClient.invalidateQueries(
                trpc.agents.getOne.queryOptions({id:initialvalues.id})
            )
        };
        onSuccess?.()
      },
      onError: (error) => {
        toast.error(error.message)
      },
    })
  );
  const form = useForm<z.infer<typeof agentsInsertSchema>>({
    resolver: zodResolver(agentsInsertSchema),
    defaultValues: {
      name: initialvalues?.name ?? "",
      instruction: initialvalues?.instruction ?? "",
    },
  });

  const isEdit = initialvalues?.id;
  const isPending = createAgent.isPending || updateAgent.isPending;

  const onSubmit = (values: z.infer<typeof agentsInsertSchema>) => {
    if (isEdit) {
      updateAgent.mutate({...values,id:initialvalues.id})
    } else {
      createAgent.mutate(values);
    }
  };

  return (
    <Form {...form}>
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        <GeneratedAvatar
          seed={form.watch("name")}
          variant="botttsNeutral"
          className="border size-16"
        />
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
          name="name"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Instructions</FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="you are helpful math assistant that ...." />
              </FormControl>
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
  );
};
