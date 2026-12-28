import type { Product } from "./message-list";

export default function ProductCard({ product }: { product: Product }) {
  const prices = product.options.map((o) => o.price);
  const lowest = Math.min(...prices);
  const hasRange = new Set(prices).size > 1;

  return (
    <div className="w-36 shrink-0 overflow-hidden rounded-lg border bg-card">
      <div className="aspect-4/5 w-full bg-muted">
        {product.image_url && (
          <img
            src={product.image_url}
            alt={`${product.name} in ${product.color}`}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-col gap-0.5 p-2">
        <p className="truncate text-sm font-medium">{product.name}</p>
        <p className="text-xs text-muted-foreground">{product.color}</p>
        <p className="text-sm">
          {hasRange ? "From " : ""}₱{lowest}
        </p>
        <p className="text-xs text-muted-foreground">
          {product.options.map((o) => o.size).join(", ")}
        </p>
      </div>
    </div>
  );
}