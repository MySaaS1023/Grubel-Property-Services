import { PageHero } from "@/components/PageHero";

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Disclaimer"
        description="Important service limitations and general information for Grubel Property Services."
      />

      <section className="bg-white py-16">
        <div className="site-container">
          <div className="mx-auto grid max-w-4xl gap-8 text-charcoal/76">
            <div>
              <h2 className="text-2xl font-black text-navy">
                General Information
              </h2>
              <p className="mt-3 leading-7">
                Information on this website is provided for general business and
                service information only. It does not create a guarantee,
                warranty, or binding scope of work until Grubel Property
                Services reviews the cleaning details and confirms the requested
                service.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-navy">
                Service Limitations
              </h2>
              <p className="mt-3 leading-7">
                Completion photos and reports of visible issues document the
                cleaning visit and do not constitute a property inspection.
                Grubel Property Services does not provide licensed home
                inspection services, engineering reports, structural
                evaluations, or specialty trade certifications.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-navy">Cleaning Scope</h2>
              <p className="mt-3 leading-7">
                Pricing, scheduling, access requirements, add-ons, and service
                availability are confirmed after reviewing the cleaning request.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

