import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import React, { useState } from "react";

export default function SearchBookings() {
      const [search, setSearch] = useState("");
      
  return (
    <div className="relative">
      <Search className="size-4 text-slate-400 absolute left-3 top-3" />
      <Input
        placeholder="Cari pesananmu disini"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="h-10 pl-11 text-base rounded-md"
      />
    </div>
  );
}
