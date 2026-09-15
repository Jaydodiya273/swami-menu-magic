import { useMemo, useState } from "react";
import { Search, Leaf, X, ChevronDown } from "lucide-react";
import {
  menuItems,
  getCategories,
  getSubcategories,
  formatPrice,
  imageFor,
  type MenuItem,
} from "@/data/menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "shrink-0 rounded-sm border px-4 py-2 text-xs uppercase tracking-[0.08em] transition-colors " +
        (active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground/80 hover:bg-accent hover:text-accent-foreground")
      }
    >
      {children}
    </button>
  );
}

export function MenuBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [subcategory, setSubcategory] = useState<string>("All");
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories = useMemo(() => getCategories(menuItems), []);
  const subcategories = useMemo(
    () => (category === "All" ? [] : getSubcategories(menuItems, category)),
    [category],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (subcategory !== "All" && item.subcategory !== subcategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.subcategory ?? "").toLowerCase().includes(q)
      );
    });
  }, [query, category, subcategory]);

  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of results) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [results]);

  return (
    <div>
      {/* Sticky search + filters (mobile friendly) */}
      <div className="sticky top-[65px] z-30 -mx-4 border-b border-border bg-background/95 px-4 pb-4 pt-3 backdrop-blur-xl lg:-mx-8 lg:px-8">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes…"
            className="h-12 rounded-sm border-primary/20 bg-card pl-10 pr-9"
            aria-label="Search dishes"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Mobile: compact collapsible category picker */}
        <div className="mt-2 sm:hidden">
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            className="flex w-full items-center justify-between rounded-sm border border-border bg-card px-4 py-3 text-sm"
            aria-expanded={filtersOpen}
          >
            <span className="truncate">
              <span className="text-muted-foreground">Category · </span>
              {category}
              {subcategory !== "All" ? ` · ${subcategory}` : ""}
            </span>
            <ChevronDown
              className={
                "size-4 shrink-0 transition-transform " +
                (filtersOpen ? "rotate-180" : "")
              }
            />
          </button>

          {filtersOpen && (
             <div className="mt-2 max-h-[45vh] overflow-y-auto rounded-sm border border-border bg-card p-2 shadow-lg">
              <div className="grid grid-cols-2 gap-1.5">
                {["All", ...categories].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setCategory(c);
                      setSubcategory("All");
                      setFiltersOpen(false);
                    }}
                    className={
                       "truncate rounded-sm px-3 py-2.5 text-left text-sm transition-colors " +
                      (category === c
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground/80 hover:bg-accent")
                    }
                  >
                    {c}
                  </button>
                ))}
              </div>
              {subcategories.length > 0 && (
                <div className="mt-2 grid grid-cols-2 gap-1.5 border-t border-border/60 pt-2">
                  {["All", ...subcategories].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSubcategory(s);
                        setFiltersOpen(false);
                      }}
                      className={
                           "truncate rounded-sm px-3 py-2.5 text-left text-sm transition-colors " +
                        (subcategory === s
                          ? "bg-secondary text-secondary-foreground"
                          : "text-muted-foreground hover:bg-accent")
                      }
                    >
                      {s === "All" ? `All ${category}` : s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Desktop / tablet: full chip grid */}
        <div className="mt-3 hidden flex-wrap gap-2 sm:flex">
          <Chip
            active={category === "All"}
            onClick={() => {
              setCategory("All");
              setSubcategory("All");
            }}
          >
            All
          </Chip>
          {categories.map((c) => (
            <Chip
              key={c}
              active={category === c}
              onClick={() => {
                setCategory(c);
                setSubcategory("All");
              }}
            >
              {c}
            </Chip>
          ))}
        </div>

        {subcategories.length > 0 && (
          <div className="mt-2 hidden flex-wrap gap-2 border-t border-border/60 pt-2 sm:flex">
            <Chip active={subcategory === "All"} onClick={() => setSubcategory("All")}>
              All {category}
            </Chip>
            {subcategories.map((s) => (
              <Chip key={s} active={subcategory === s} onClick={() => setSubcategory(s)}>
                {s}
              </Chip>
            ))}
          </div>
        )}
      </div>


      <p className="mt-4 text-sm text-muted-foreground">
        {results.length} {results.length === 1 ? "dish" : "dishes"}
      </p>

      {grouped.length === 0 && (
        <p className="py-16 text-center text-muted-foreground">
          No dishes match your search.
        </p>
      )}

      {grouped.map(([cat, items]) => (
         <section key={cat} className="mt-9 sm:mt-12">
           <h2 className="font-display text-2xl text-primary sm:text-3xl">{cat}</h2>
          <div className="gold-rule mt-2 mb-3 sm:mb-4" />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelected(item)}
                 className="surface-card group flex cursor-pointer items-center gap-3 overflow-hidden rounded-sm p-2 sm:flex-col sm:items-stretch sm:p-0"
              >
                <img
                  src={imageFor(item)}
                  alt={item.name}
                  loading="lazy"
                  width={900}
                  height={700}
                   className="size-16 shrink-0 rounded-sm object-cover transition-transform duration-700 group-hover:scale-105 sm:h-48 sm:w-full sm:rounded-none"
                />
                <div className="flex min-w-0 flex-1 flex-col sm:p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="min-w-0 text-sm leading-snug sm:text-base">
                      {item.name}
                    </h3>
                    {item.veg && (
                      <span
                        title="Vegetarian"
                        aria-label="Vegetarian"
                        className="mt-0.5 inline-flex size-3.5 shrink-0 items-center justify-center rounded-sm border border-veg"
                      >
                        <span className="size-1.5 rounded-full bg-veg" />
                      </span>
                    )}
                  </div>
                  {item.subcategory && (
                    <p className="truncate text-xs text-muted-foreground">
                      {item.subcategory}
                    </p>
                  )}
                  <div className="mt-1 flex items-center justify-between gap-2 sm:mt-auto sm:pt-3">
                    <span className="font-display text-base text-primary sm:text-lg">
                      {formatPrice(item.price)}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="hidden sm:inline-flex"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected(item);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </article>

            ))}
          </div>
        </section>
      ))}

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-md">
          {selected && (
            <>
              <img
                src={imageFor(selected)}
                alt={selected.name}
                loading="lazy"
                width={900}
                height={700}
                className="h-48 w-full rounded-lg object-cover"
              />
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 font-display text-xl">
                  {selected.name}
                  {selected.veg && <Leaf className="size-4 text-veg" />}
                </DialogTitle>
                <DialogDescription>
                  {selected.category}
                  {selected.subcategory ? ` · ${selected.subcategory}` : ""}
                </DialogDescription>
              </DialogHeader>

              <p className="font-display text-2xl text-primary">
                {formatPrice(selected.price)}
              </p>

              {selected.description ? (
                <p className="text-sm text-muted-foreground">{selected.description}</p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Description not added yet.
                </p>
              )}

              {selected.ingredients && selected.ingredients.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold">Ingredients</h4>
                  <p className="text-sm text-muted-foreground">
                    {selected.ingredients.join(", ")}
                  </p>
                </div>
              )}

              <p className="text-xs text-muted-foreground">
                Photograph is representative of the dish.
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
