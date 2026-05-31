import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const resources = [
  { title: "Communication Pillar — Session 1 Recap", pillar: "Communication", type: "Recap" },
  { title: "Personal Brand Worksheet", pillar: "Branding", type: "Worksheet" },
  { title: "Leadership Framework Overview", pillar: "Leadership", type: "Guide" },
  { title: "VOCI Constitution (excerpt)", pillar: "Foundation", type: "Policy" },
  { title: "Voice Recording Best Practices", pillar: "Communication", type: "Guide" },
];

export default function ResourcesPage() {
  return (
    <div>
      <PageHeader
        title="Resources"
        description="Member-only curriculum links, session recaps, and reference materials."
      />
      <div className="space-y-3">
        {resources.map((r) => (
          <Card key={r.title} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="blue">{r.pillar}</Badge>
                <Badge variant="outline">{r.type}</Badge>
              </div>
              <p className="mt-2 font-semibold text-[var(--voci-dark-blue)]">{r.title}</p>
            </div>
            <button type="button" className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--voci-blue)]">
              Open <ExternalLink size={14} />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
