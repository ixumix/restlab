import type { MenuCategoryView } from "@/lib/site-types";

const tagLabels: Record<string, string> = {
  veg: "Вег",
  spicy: "Острое",
  new: "Новинка"
};

type MenuBlockProps = {
  categories: MenuCategoryView[];
};

export function MenuBlock({ categories }: MenuBlockProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <section id="menu" className="bg-background px-4 py-16 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm uppercase tracking-wide text-muted-foreground">Меню</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Попробуйте лучшее</h2>
        </div>

        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category.id}>
              <h3 className="mb-6 text-2xl font-semibold">{category.title}</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {category.items.map((item) => (
                  <article key={item.id} className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                    <div className="flex gap-4">
                      {item.imageUrl ? (
                        <div
                          aria-label={item.title}
                          className="h-24 w-24 shrink-0 rounded-xl bg-cover bg-center"
                          role="img"
                          style={{ backgroundImage: `url(${item.imageUrl})` }}
                        />
                      ) : (
                        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-muted text-xs text-muted-foreground">
                          Фото
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="font-medium">{item.title}</h4>
                          <span className="shrink-0 font-semibold">{item.price} ₽</span>
                        </div>
                        {item.description ? <p className="mt-2 text-sm text-muted-foreground">{item.description}</p> : null}
                        {item.tags.length > 0 ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span key={tag} className="rounded-full bg-muted px-2 py-1 text-xs">
                                {tagLabels[tag] ?? tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
