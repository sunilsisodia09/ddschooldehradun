
"use client";

import type { StaffMember } from "@/types/staff";

export default function StaffCard({
  member,
}: {
  member: StaffMember;
}) {
  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement>
  ) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80";
  };

  return (
    <article className="staff-card">
      <img
        src={member.image}
        alt={member.name}
        onError={handleImageError}
      />

      <div>
        <h3>{member.name}</h3>
        <p>{member.role}</p>

        {member.qualification && (
          <small>{member.qualification}</small>
        )}
      </div>
    </article>
  );
}
