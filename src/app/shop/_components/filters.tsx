"use client";

import { useEffect, useState } from "react";
import type { Category } from "@/generated/prisma/enums";
import { useDebounce } from "@uidotdev/usehooks";
import { DollarSign } from "lucide-react";
import { parseAsInteger, useQueryState } from "nuqs";
import { Card, CardContent } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

const categories = ["ALL", "BED", "CHAIR", "LAMP", "RACK", "SOFA", "TABLE", "WARDROBE"] satisfies Array<
  Category | "ALL"
>;

export function ShopFilters() {
  // URL state
  const [category, setCategory] = useQueryState("category", { defaultValue: "ALL" });
  const [minQuery, setMinQuery] = useQueryState("min", parseAsInteger.withDefault(0));
  const [maxQuery, setMaxQuery] = useQueryState("max", parseAsInteger.withDefault(3000));

  // Local state for sliders (instant UI updates)
  const [minLocal, setMinLocal] = useState(minQuery);
  const [maxLocal, setMaxLocal] = useState(maxQuery);

  // Debounced values
  const debouncedMin = useDebounce(minLocal, 500);
  const debouncedMax = useDebounce(maxLocal, 500);

  // Sync local state when URL changes (e.g., browser back/forward)
  useEffect(() => {
    setMinLocal(minQuery);
  }, [minQuery]);

  useEffect(() => {
    setMaxLocal(maxQuery);
  }, [maxQuery]);

  // Update URL when debounced values change
  useEffect(() => {
    if (debouncedMin !== minQuery) {
      void setMinQuery(debouncedMin);
    }
  }, [debouncedMin, minQuery, setMinQuery]);

  useEffect(() => {
    if (debouncedMax !== maxQuery) {
      void setMaxQuery(debouncedMax);
    }
  }, [debouncedMax, maxQuery, setMaxQuery]);

  const handleMinChange = (value: number[]) => {
    setMinLocal(value[0]);
  };

  const handleMaxChange = (value: number[]) => {
    setMaxLocal(value[0]);
  };

  return (
    <Card className="w-full max-w-xl border-0 shadow-none">
      <CardContent className="flex gap-8 space-y-6">
        {/* ----- Category ----- */}
        <section className="w-1/3">
          <h3 className="text-muted-foreground pb-2 text-sm font-semibold">Category</h3>
          <Select onValueChange={setCategory} value={category}>
            <SelectTrigger className="h-10 w-full">
              <SelectValue placeholder="Pick a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Browse</SelectLabel>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>
                    {cat.charAt(0) + cat.slice(1).toLowerCase()}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </section>

        {/* ----- Price Range ----- */}
        <section>
          {/* <h3 className="text-muted-foreground mb-3 text-sm font-semibold">Price Range</h3> */}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="min_price" className="text-muted-foreground pb-2 text-sm font-semibold">
                Min
              </Label>
              <InputGroup>
                <InputGroupInput
                  id="min_price"
                  value={minLocal}
                  onChange={e => setMinLocal(Number(e.target.value))}
                  type="number"
                />
                <InputGroupAddon>
                  <DollarSign />
                </InputGroupAddon>
              </InputGroup>
            </div>
            <div>
              <Label htmlFor="max_price" className="text-muted-foreground pb-2 text-sm font-semibold">
                Max
              </Label>
              <InputGroup>
                <InputGroupInput
                  id="max_price"
                  value={maxLocal}
                  onChange={e => setMaxLocal(Number(e.target.value))}
                  type="number"
                />
                <InputGroupAddon>
                  <DollarSign />
                </InputGroupAddon>
              </InputGroup>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <Slider value={[minLocal]} onValueChange={handleMinChange} max={3000} step={10} />
            <Slider value={[maxLocal]} onValueChange={handleMaxChange} max={3000} step={10} />
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
