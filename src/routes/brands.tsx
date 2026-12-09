import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/catalogue-ui";
import { products } from "@/lib/catalogue";

const brands = Array.from(
  new Set(
    products.flatMap((product) => {
      return [product.brand, product.manufacturer].filter((value): value is string =>
        Boolean(value),
      );
    }),
  ),
).sort();

const brandLogos: Record<string, string> = {
  AGSI: "/brands/agsi.png",
  Ariston: "/brands/ariston.png",
  "East Steel": "/brands/east-steel.png",
  Ferco: "/brands/ferco.png",
  Goldenplex: "/brands/goldenplex.png",
  "Gulf Steel": "/brands/gulf-steel.jpeg",
  Hardcore: "/brands/hardcore.png",
  Jaquar: "/brands/jaquar.jpeg",
  "Jindal Steel": "/brands/jindal-steel.jpeg",
  Jotun: "/brands/jotun.jpeg",
  Makita: "/brands/makita.png",
  Polybit: "/brands/polybit.png",
  "Qatar Steel": "/brands/qatar-steel.png",
  "RR Kabel": "/brands/rr-kabel.svg",
  "Sharjah Cement": "/brands/sharjah-cement.png",
  Springplex: "/brands/springplex.png",
  Springtop: "/brands/springtop.png",
  Universal: "/brands/universal.png",
  "Viva Max Silver": "/brands/viva-max-silver.jpeg",
};

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Brands | Razeen Building Materials UAE" },
      {
        name: "description",
        content: "Explore brands and manufacturers listed in Razeen's supplied product catalogues.",
      },
      { property: "og:title", content: "Brands | Razeen Building Materials UAE" },
      {
        property: "og:description",
        content: "Product brands organized for clear trade discovery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BrandsPage,
});
function BrandsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Brands"
        title="Product ranges, clearly organized"
        copy="Brands and manufacturers are taken directly from the supplied product catalogues."
      />
      <section className="section-space">
        <div className="site-container grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {brands.map((brand) => (
            <div key={brand} className="flex min-h-32 items-center gap-4 bg-background p-5">
              {brandLogos[brand] ? (
                <img
                  src={`${import.meta.env.BASE_URL}${brandLogos[brand].replace(/^\//, "")}`}
                  alt={`${brand} logo`}
                  width={96}
                  height={64}
                  loading="lazy"
                  className="h-16 w-20 shrink-0 rounded bg-white object-contain p-1"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="grid h-16 w-20 shrink-0 place-items-center rounded bg-secondary text-lg font-black tracking-tight text-primary"
                >
                  {brand
                    .split(/\s+/)
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 3)
                    .toUpperCase()}
                </span>
              )}
              <span className="text-base font-extrabold text-primary sm:text-lg">{brand}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
