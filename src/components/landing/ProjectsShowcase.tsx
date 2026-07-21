import { Card, CardBody, CardFooter } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { demoListings } from "@/components/landing/demo-data";
import { formatPKR } from "@/lib/utils";
import { WHATSAPP_LINK } from "@/lib/constants";

const typeLabel: Record<string, string> = {
  plot: "Residential Plot",
  file: "Investment File",
  shop: "Commercial Shop",
};

export function ProjectsShowcase() {
  return (
    <section id="projects" className="bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Inventory</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-surface sm:text-4xl">
            Featured Inventory
          </h2>
          <p className="mt-4 text-muted">
            A sample of the plots, files, and shops currently available across our projects.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {demoListings.map((listing) => (
            <Card key={listing.id} className="flex flex-col overflow-hidden">
              <div className="flex h-36 items-center justify-center bg-surface">
                <span className="font-display text-lg font-semibold text-white/90">
                  {typeLabel[listing.type]}
                </span>
              </div>

              <CardBody className="flex flex-1 flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-secondary">
                      {listing.projectName}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-surface">
                      {listing.unitNumber}
                    </h3>
                  </div>
                  <StatusBadge status={listing.status} />
                </div>

                <dl className="grid grid-cols-2 gap-y-2 text-sm text-surface/80">
                  <div>
                    <dt className="text-muted">Location</dt>
                    <dd className="font-medium">{listing.location}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Block</dt>
                    <dd className="font-medium">{listing.block}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Size</dt>
                    <dd className="font-medium">
                      {listing.sizeMarla ? `${listing.sizeMarla} Marla` : `${listing.sizeSqft} Sqft`}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Price</dt>
                    <dd className="font-semibold text-primary">{formatPKR(listing.price)}</dd>
                  </div>
                </dl>
              </CardBody>

              <CardFooter>
                <Button href={WHATSAPP_LINK} variant="secondary" className="w-full justify-center">
                  Ask About This Unit
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
