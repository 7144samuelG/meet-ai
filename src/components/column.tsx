"use client";

import { AgentsGetMany, GetAgentOne } from "@/modules/agents/types";
import { ColumnDef } from "@tanstack/react-table";
import { GeneratedAvatar } from "./generated-avatar";
import { CornerDownRightIcon, VideoIcon } from "lucide-react";
import { Badge } from "./ui/badge";
// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

export const columns: ColumnDef<AgentsGetMany[number]>[] = [
  {
    accessorKey: "Name",
    header: "Agent Name",
    cell: ({ row }) => {
      return (
        <div className="flex flex-col gap-y-1">
          <div className="flex items-center gap-x-2">
            <GeneratedAvatar
              variant="botttsNeutral"
              seed={row.original.name}
              className="size-6"
            />
            <span className="capitalize font-semibold">
              {row.original.name}
            </span>
          </div>

          <div className="flex items-center gap-x-2">
            <CornerDownRightIcon className="size-3 text-muted-foreground" />
            <span className="text-sm text-muted-foreground capitalize max-w-[200px] truncate">
              {row.original.instruction}
            </span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "MeetingCount",
    header: "Meeting",
    cell: ({ row }) => (
      <Badge
        variant="outline"
        className="flex items-center gap-x-2 [&>svg]:size-4"
      >
        <VideoIcon className="tetx-blue-700" />
        {row.original.MeetingCount}
        {row.original.MeetingCount === 1 ? "Meeting" : "Meetings"}
      </Badge>
    ),
  },
];
''