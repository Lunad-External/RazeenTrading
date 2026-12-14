import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/catalogue-ui";
import { Button } from "@/components/ui/button";

const productGroups = [
  {
    title: "Tools & hardware",
    products: "Hand tools, power tools, hardware and fasteners",
  },
  {
    title: "Electrical, plumbing & water",
    products: "Electrical supplies, plumbing and sanitary products, water heaters and water pumps",
  },
  {
    title: "Finishing & fabrication",
    products: "Paints and painting accessories, welding equipment, adhesives and sealants",
  },
  {
    title: "Industrial, safety & packaging",
    products: "Safety equipment, industrial consumables and packaging materials",
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Razeen | Building Materials UAE" },
      {
        name: "description",
        content:
          "Meet Razeen Building Materials Trading LLC, a UAE supplier of building materials, hardware, industrial supplies and maintenance products for more than two decades.",
      },
      { property: "og:title", content: "About Razeen | Building Materials UAE" },
      {
        property: "og:description",
        content: "Building, industrial and maintenance supply solutions across the UAE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Razeen"
        title="Your Trusted Partner for Building, Industrial & Maintenance Solutions."
        copy="Razeen Building Materials Trading LLC has been a trusted name in the UAE market for more than two decades."
      />
      <section className="section-space">
        <div className="site-container">
          <div className="grid gap-6 border-y border-border py-6 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-bold text-primary">20+ years</p>
              <p className="mt-1 text-sm text-muted-foreground">Serving the UAE market</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">10,000+</p>
              <p className="mt-1 text-sm text-muted-foreground">Products across key categories</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">2 locations</p>
              <p className="mt-1 text-sm text-muted-foreground">Showrooms in Dubai</p>
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase text-primary-light">Who we are</p>
              <h2 className="mt-3 text-3xl font-bold text-primary">A dependable supply partner</h2>
            </div>
            <div className="space-y-5 leading-7 text-muted-foreground">
              <p>
                We provide comprehensive solutions in building materials, hardware, industrial
                supplies and maintenance products. With a strong presence in Dubai through our
                showrooms in Umm Ramool and Al Qusais, supported by dedicated warehousing and
                delivery facilities, we bring a wide range of products together under one roof.
              </p>
              <p>
                Our facilities and supplier network help us provide reliable availability,
                competitive pricing and efficient service for everyday needs and larger
                requirements.
              </p>
            </div>
          </div>

          <div className="mt-20">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase text-primary-light">What we supply</p>
              <h2 className="mt-3 text-3xl font-bold text-primary">
                A broad range, under one roof
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Our portfolio includes over 10,000 products for building, industrial and maintenance
                requirements.
              </p>
            </div>
            <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {productGroups.map(({ title, products }) => (
                <article key={title} className="border-t border-border pt-5">
                  <h3 className="text-lg font-bold text-primary">{title}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{products}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-20 grid gap-8 border-t border-border pt-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase text-primary-light">Who we serve</p>
              <h2 className="mt-3 text-3xl font-bold text-primary">
                Support for work of every scale
              </h2>
            </div>
            <p className="leading-7 text-muted-foreground">
              We serve construction, facilities management, general maintenance, automotive
              workshops, manufacturing, fabrication, interior fit-out and engineering businesses, as
              well as individual professionals and retail customers.
            </p>
          </div>

          <div className="mt-16 grid gap-8 bg-surface p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="text-xs font-bold uppercase text-primary-light">How we work</p>
              <h2 className="mt-3 text-3xl font-bold text-primary">
                Practical solutions and dependable support
              </h2>
            </div>
            <div className="space-y-5 leading-7 text-muted-foreground">
              <p>
                Through our strong supplier network, extensive industry experience and knowledgeable
                sales team, we strive to provide quality products from reputable brands, practical
                solutions and dependable customer support.
              </p>
              <p>
                Our understanding of the industry enables us to cater to requirements of all sizes,
                from everyday maintenance needs to bulk industrial and project supplies.
              </p>
              <p>
                At Razeen, our responsibility extends beyond supplying products. We are committed to
                understanding our customers’ requirements, simplifying their procurement process and
                helping them complete their work efficiently.
              </p>
            </div>
          </div>

          <div className="mt-20 grid gap-8 border-t border-border pt-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase text-primary-light">Looking ahead</p>
              <h2 className="mt-3 text-3xl font-bold text-primary">
                Built on lasting relationships
              </h2>
            </div>
            <div>
              <p className="leading-7 text-muted-foreground">
                As we continue to grow, our focus remains on expanding our product portfolio,
                strengthening our infrastructure and building lasting relationships through quality,
                reliability, integrity and customer satisfaction.
              </p>
              <Button asChild className="mt-6">
                <Link to="/quote" search={{ product: "" }}>
                  Discuss a requirement <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
