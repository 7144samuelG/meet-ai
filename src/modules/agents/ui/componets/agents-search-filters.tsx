import { Input } from "@/components/ui/input";
import { useAgentFilters } from "../../hooks/use-agent-filters";
import { SearchIcon } from "lucide-react";

export const SearchFilters = () => {
  const [filters, setFilters] = useAgentFilters();
  return (
    <div className="relative">
      <Input
        placeholder="filter by name"
        value={filters.search}
        onChange={(e) => setFilters({ search: e.target.value })}
        className="bg-white h-9 pl-7 w-[200px]"
      />
      <SearchIcon className="size-4 absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
};
