import { getCohortPeers } from "@/lib/data/portal";
import { DirectoryClient } from "@/components/portal/directory-client";

export default async function DirectoryPage() {
  const peers = await getCohortPeers();
  return <DirectoryClient peers={peers} />;
}
