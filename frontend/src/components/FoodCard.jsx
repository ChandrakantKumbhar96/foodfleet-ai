import { Plus, Star } from "lucide-react";
import { foodImage } from "../data/sampleData";

export function FoodCard({ item, onAdd }) {
  return (
    <article className="panel overflow-hidden rounded-lg">
      <img src={item.image || foodImage} alt={item.name} className="h-36 w-full object-cover" />
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-black text-fleet-ink">{item.name}</h3>
            <p className="text-sm text-fleet-muted">{item.cuisine} · {item.category}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-bold text-fleet-green">
            <Star size={13} fill="currentColor" /> {item.rating || 4.4}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="font-black text-fleet-ink">Rs {item.price}</span>
          <span className={item.isVeg ? "font-bold text-fleet-green" : "font-bold text-red-600"}>
            {item.isVeg ? "Veg" : "Non-veg"} · {item.spiceLevel}
          </span>
        </div>
        {onAdd ? (
          <button className="btn-primary w-full" onClick={() => onAdd(item)}>
            <Plus size={17} /> Add to cart
          </button>
        ) : null}
      </div>
    </article>
  );
}
