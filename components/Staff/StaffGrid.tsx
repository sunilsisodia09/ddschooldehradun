
import { staffMembers } from "@/data/staff";
import StaffCard from "@/components/Staff/StaffCard";

export default function StaffGrid() {
  return (
    <div className="staff-grid">
      {staffMembers.map((member, i) => (
        <StaffCard
          key={`${member.name}-${i}`}
          member={member}
        />
      ))}
    </div>
  );
}
