import { Link } from "react-router-dom";
import type { Community } from "../types";

interface CommunityCardProps {
  community: Community;
}

export function CommunityCard({ community }: CommunityCardProps) {
  return (
    <article className="community-card">
      <div className="card-topline">
        <span className="community-type">{community.type || "Community"}</span>
      </div>
      <h2>
        <Link to={`/communities/${encodeURIComponent(community.id)}`}>
          {community.name}
        </Link>
      </h2>
      <p>{community.description || "No description has been added yet."}</p>
      <Link
        className="text-link"
        to={`/communities/${encodeURIComponent(community.id)}`}
        aria-label={`View ${community.name}`}
      >
        View community <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
