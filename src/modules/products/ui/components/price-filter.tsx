"use client";

import { ChangeEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Props {
  minPrice?: string | null;
  maxPrice?: string | null;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
}

const sanitizePriceInput = (value: string) => {
  const numericValue = value.replace(/[^0-9.]/g, "");
  const [integerPart, ...decimalParts] = numericValue.split(".");

  if (decimalParts.length === 0) return integerPart ?? "";

  return `${integerPart ?? ""}.${decimalParts.join("").slice(0, 2)}`;
};

export const formatAsCurrency = (value: string) => {
  const sanitizedValue = sanitizePriceInput(value);
  if (!sanitizedValue) return "";

  const [integerPart, decimalPart] = sanitizedValue.split(".");

  const formattedInteger = new Intl.NumberFormat("en-US").format(
    Number(integerPart || "0"),
  );

  return decimalPart !== undefined
    ? `$${formattedInteger}.${decimalPart}`
    : `$${formattedInteger}`;
};

export const PriceFilter = ({
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
}: Props) => {
  const handleMinPriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    onMinPriceChange(sanitizePriceInput(e.target.value));
  };

  const handleMaxPriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    onMaxPriceChange(sanitizePriceInput(e.target.value));
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-2">
        <Label className="font-medium text-base">Minimum price</Label>
        <Input
          type="text"
          placeholder="$0"
          value={minPrice ? formatAsCurrency(minPrice) : ""}
          onChange={handleMinPriceChange}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label className="font-medium text-base">Maximum price</Label>
        <Input
          type="text"
          placeholder="∞" // Infinity sign
          value={maxPrice ? formatAsCurrency(maxPrice) : ""}
          onChange={handleMaxPriceChange}
        />
      </div>
    </div>
  );
};
