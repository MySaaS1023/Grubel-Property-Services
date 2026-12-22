import { PageHero } from "@/components/PageHero";

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms"
        title="Terms of Service"
        description="These terms outline website, service request, scheduling, payment, access, and scope expectations for Grubel Property Services."
      />
      <section className="bg-white py-14">
        <div className="site-container">
          <div className="mx-auto max-w-4xl space-y-4 leading-7 text-charcoal/75 [&_h2]:pt-4 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-navy">
            <h2>Service Scope</h2>
            <p>
              Grubel Property Services offers vacation rental turnover cleaning
              and agreed cleaning add-ons. All requests are subject to property-specific
              review, availability, confirmed pricing, access and written scope.
              Submitting a request does not confirm an appointment.
            </p>
            <h2>Scope-of-Work Clarification</h2>
            <p>
              Any estimate, quote, or message is limited to the
              work specifically described. Additional conditions discovered
              during work may require a revised scope, additional approval,
              or a separate quote.
            </p>
            <h2>Visual Review Limitations</h2>
            <p>
              Completion photos and reporting of visible issues are provided for
              cleaning and turnover documentation. They are not
              licensed home inspections, engineering reports, code compliance
              reviews, or guarantees of hidden conditions.
            </p>
            <h2>Scheduling and Property Access</h2>
            <p>
              Scheduling depends on availability, property access, cleaning
              scope, and required supplies. Customers are
              responsible for providing lawful access, accurate property
              information, and any required permissions.
            </p>
            <h2>Payment Expectations</h2>
            <p>
              Deposits, progress payments, or final payments may be required
              based on the approved quote or service scope. Work may be paused
              or rescheduled if payment or approval requirements are not met.
            </p>
            <h2>Liability Limitations</h2>
            <p>
              Grubel Property Services is not responsible for pre-existing
              conditions, concealed damage, inaccessible areas, inaccurate
              customer-provided information, unauthorized property access, or
              work performed by unapproved third parties.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

