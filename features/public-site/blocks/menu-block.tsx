type MenuItemView = {
  id: string;
  title: string;
  description: string | null;
  price: string;
  imageUrl: string | null;
  tags: string[];
};

type MenuCategoryView = {
  id: string;
  title: string;
  items: MenuItemView[];
};

const tagLabels: Record<string, string> = {
  veg: "Вег",
  spicy: "Острое",
  new: "Новинка",
};

export function MenuBlock({
  heading,
  categories,
}: {
  heading: string;
  categories: MenuCategoryView[];
}) {
  return (
    <section id="menu" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-semibold tracking-tight">{heading}</h2>

        {categories.length === 0 ? (
          <p className="mt-6 opacity-60">Меню скоро появится.</p>
        ) : (
          <div className="mt-8 space-y-10">
            {categories.map((category) => (
              <div key={category.id}>
                <h3 className="mb-4 text-xl font-semibold">{category.title}</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {category.items.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-lg border border-black/10 bg-white/50 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="font-medium">{item.title}</h4>
                        <span className="shrink-0 font-semibold">{item.price} ₽</span>
                      </div>
                      {item.description ? (
                        <p className="mt-2 text-sm opacity-70">{item.description}</p>
                      ) : null}
                      {item.tags.length > 0 ? (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-black/5 px-2 py-1 text-xs"
                            >
                              {tagLabels[tag] ?? tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
