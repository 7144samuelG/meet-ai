import { ResponseiveDialog } from "@/components/responsive-dialog";

import { EditAgentForm } from "./agent-update-form ";
import { GetAgentOne } from "../../types";
interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialvalues:GetAgentOne;
}

export const UpdateAgentDialog = ({ open, onOpenChange ,initialvalues}: Props) => {
  return (
    <ResponseiveDialog
      open={open}
      title="Edit agent "
      description="Edit agent details"
      onOpenChange={onOpenChange}
    >
      <EditAgentForm
        onSuccess={() => onOpenChange(false)}
        onCancel={() => onOpenChange(false)}
        initialvalues={initialvalues}
      />
    </ResponseiveDialog>
  );
};
