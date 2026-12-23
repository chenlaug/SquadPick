"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Platform } from "@/lib/types/Game";

export default function Page() {
  const itemsPlatform = [
    { value: Platform.PC, label: "PC" },
    { value: Platform.PLAYSTATION, label: "PlayStation" },
    { value: Platform.XBOX, label: "Xbox" },
    { value: Platform.SWITCH, label: "Switch" },
    { value: Platform.MOBILE, label: "Mobile" },
  ];

  return (
    <div>
      <h1>Create Room</h1>
      <Select items={itemsPlatform}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Theme" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {itemsPlatform.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <input type="number" placeholder="Player Count" />
      <input type="number" placeholder="Max Price" />
      <input type="text" placeholder="Genres (comma-separated)" />
      <button>Create Room</button>
    </div>
  );
}
