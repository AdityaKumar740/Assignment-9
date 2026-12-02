import {
  CheckCircle2,
  CircleSlash2,
  Clock3,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  getApprovalStatusLabel,
  type MenuApprovalStatus,
} from "@/lib/menu";
import { cn } from "@/lib/utils";

const statusStyles: Record<
  MenuApprovalStatus,
  { className: string; icon: LucideIcon }
> = {
  approved: {
    className: "border-[#3c8052]/20 bg-[#3c8052]/10 text-[#28633c]",
    icon: CheckCircle2,
  },
  pending: {
    className: "border-orange/25 bg-orange/15 text-[#8a4a12]",
    icon: Clock3,
  },
  rejected: {
    className: "border-red/20 bg-red/10 text-red",
    icon: XCircle,
  },
};

export function ApprovalBadge({ status }: { status: MenuApprovalStatus }) {
  const style = statusStyles[status];
  const Icon = style.icon;

  return (
    <Badge variant="outline" className={cn("gap-1.5", style.className)}>
      <Icon size={12} />
      {getApprovalStatusLabel(status)}
    </Badge>
  );
}

export function AvailabilityBadge({ isAvailable }: { isAvailable: boolean }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5",
        isAvailable
          ? "border-[#3c8052]/20 bg-[#3c8052]/10 text-[#28633c]"
          : "border-ink/15 bg-ink/[0.04] text-ink/55",
      )}
    >
      <CircleSlash2 size={12} />
      {isAvailable ? "Available" : "Unavailable"}
    </Badge>
  );
}

export function ApprovalNotice({
  status,
  rejectionReason,
}: {
  status: MenuApprovalStatus;
  rejectionReason?: string;
}) {
  const content = {
    approved: {
      title: "Approved and live",
      description:
        "This item is visible on the public menu while availability is on. Saving changes to its details sends it back for review.",
      className: "border-[#3c8052]/20 bg-[#3c8052]/[0.06] text-[#28633c]",
      icon: CheckCircle2,
    },
    pending: {
      title: "Pending review",
      description:
        "PizzaHub is reviewing this item. It stays private until an administrator approves it.",
      className: "border-orange/25 bg-orange/[0.08] text-[#8a4a12]",
      icon: Clock3,
    },
    rejected: {
      title: "Changes requested",
      description:
        rejectionReason ||
        "Update the item details and save to resubmit it for approval. It is not visible publicly.",
      className: "border-red/20 bg-red/[0.06] text-red",
      icon: XCircle,
    },
  }[status];

  const Icon = content.icon;

  return (
    <div className={cn("flex gap-3 rounded-2xl border p-4", content.className)}>
      <Icon size={20} className="mt-0.5 shrink-0" />
      <div>
        <p className="text-sm font-bold">{content.title}</p>
        <p className="mt-1 text-xs leading-5 opacity-80">{content.description}</p>
      </div>
    </div>
  );
}
