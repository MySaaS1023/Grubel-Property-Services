# Grubel vacation rental cleaning launch

The existing Grubel Property Services business and domain are retained. The public experience is focused exclusively on vacation rental turnover cleaning. No database schema, existing customer records, prior project records, or production credentials are changed.

## Launch configuration
- Continue using the existing Supabase service and admin auth configuration.
- Continue using the existing Resend sender and business mailbox configuration.
- Confirm service ZIP codes, standard/add-on prices, quote and payment collection procedures, and service terms before accepting work. The website does not claim a fixed price or instant reservation.
- Requests save into the existing `service_requests` table using service type `Vacation Rental Turnover`. A new admin dashboard at `/admin/cleaning` shows these separately, with sequential cleaning-specific statuses. Confirm pricing and check scheduling conflicts manually before marking Scheduled.
- No automatic Airbnb/Vrbo calendar integration, payments for new cleanings, automatic slot locking, or customer-facing completion-photo upload/delivery is enabled in this launch. Send quotes, payment instructions, and completion photos directly to hosts.
- Prior project, portal, payment and vendor records and routes are preserved for historical access, but removed from the new public navigation. Legacy public service pages redirect to Services.
- The photo is AI-generated hospitality imagery, not a claim of previously serviced properties.
- Review the updated service-scope wording in Terms and Privacy before publication.

## Verification
Run `npm ci`, `npm run build`, and `node --experimental-strip-types --test tests/cleaning.test.mts` on Node 22+.
In a staging database, verify a cleaning request is stored, both confirmation emails are sent, and admin status changes work. Test failure states, including database unavailability and email failure. Do not submit test requests to production without authorization.
