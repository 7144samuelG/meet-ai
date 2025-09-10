import { ResponseiveDialog } from "@/components/responsive-dialog";
import { MeetingForm } from "./meeting-form";
import { useRouter } from "next/navigation";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const NewMeetingDialog = ({ open, onOpenChange }: Props) => {
    const router=useRouter();
  return (
    <ResponseiveDialog
      open={open}
      title="new agent"
      description="create new agent"
      onOpenChange={onOpenChange}
    >
     <MeetingForm   
      onSuccess={(id)=>{
        onOpenChange(false);
        router.push(`/meeting/${id}`)
      }}
      onCancel={()=>onOpenChange}
     
     />
    </ResponseiveDialog>
  );
};
