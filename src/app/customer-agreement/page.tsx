import type { Metadata } from "next";
import { BUSINESS } from "@/lib/data/business";

export const metadata: Metadata = {
  title: "Customer Agreement",
  description: `The Customer Service Agreement that applies to every ${BUSINESS.name} booking.`,
};

function Todo({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-gold-soft px-1.5 py-0.5 font-semibold text-gold-dark">
      TODO: {children}
    </span>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-10 font-display text-xl font-bold text-ink sm:text-2xl">{children}</h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 leading-relaxed text-ink/75">{children}</p>;
}

function UL({ children }: { children: React.ReactNode }) {
  return <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink/75">{children}</ul>;
}

export default function CustomerAgreementPage() {
  return (
    <div className="pt-4">
      <section className="bg-paper pb-4 pt-10">
        <div className="container-page max-w-3xl">
          <h1 className="font-hero text-4xl tracking-wide sm:text-5xl">
            {BUSINESS.name} &mdash; Customer Service Agreement
          </h1>
          <p className="mt-3 text-sm text-ink/50">
            Last updated: <Todo>DATE</Todo>
          </p>
        </div>
      </section>

      <section className="bg-paper pb-20">
        <div className="container-page max-w-3xl">
          <P>
            This Customer Service Agreement (&ldquo;Agreement&rdquo;) is entered into between{" "}
            <strong className="text-ink">{BUSINESS.name}</strong> (&ldquo;Company,&rdquo;
            &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) and the customer requesting
            services (&ldquo;Customer,&rdquo; &ldquo;you,&rdquo; or &ldquo;your&rdquo;). By
            booking a service, accepting a quote, signing this Agreement, or allowing our crew to
            begin work, you agree to the terms below.
          </P>

          <H2>1. Scope of Services</H2>
          <P>
            {`${BUSINESS.name} agrees to remove, load, transport, and dispose of or recycle/donate the items specified by the Customer at the time of booking or on-site walkthrough (“the Items”). Any items not identified or approved on-site are not included in the original quote and may result in an updated price.`}
          </P>

          <H2>2. Pricing &amp; Payment</H2>
          <UL>
            <li>
              Pricing is based on volume (truck space), weight, item type, and labor required,
              unless otherwise quoted as a flat rate.
            </li>
            <li>
              A final price will be confirmed on-site before work begins. The Customer must
              approve the final price prior to removal.
            </li>
            <li>
              Payment is due in full upon completion of service unless other arrangements were
              made in writing.
            </li>
            <li>
              We accept <Todo>payment methods &mdash; e.g. cash / credit card / e-transfer</Todo>.
            </li>
            <li>
              Additional fees may apply for: excessive weight (e.g., concrete, dirt, tile,
              roofing material), items requiring special disposal (e.g., electronics, tires,
              hazardous materials), difficult access (long carries, stairs, no elevator), or
              after-hours/rush service.
            </li>
          </UL>

          <H2>3. Customer Responsibilities</H2>
          <P>The Customer agrees to:</P>
          <UL>
            <li>Provide an accurate description of items and access conditions when booking.</li>
            <li>
              Ensure all items to be removed are clearly identified and separated from items
              that are to remain.
            </li>
            <li>Confirm that they own the items or have the legal right to dispose of them.</li>
            <li>
              Remove or disclose the presence of any hazardous, illegal, or prohibited materials
              (see Section 4).
            </li>
            <li>Ensure a clear, safe path for crew members to access and remove items.</li>
          </UL>

          <H2>4. Prohibited Items</H2>
          <P>
            Unless specifically agreed to in advance and in writing, {BUSINESS.name} does{" "}
            <strong className="text-ink">not</strong> accept:
          </P>
          <UL>
            <li>Hazardous or toxic materials (asbestos, chemicals, paint, propane tanks, fuel, etc.)</li>
            <li>Medical or biohazard waste</li>
            <li>Explosives, ammunition, or firearms</li>
            <li>Any items prohibited under local, state/provincial, or federal law</li>
          </UL>
          <P>
            If prohibited items are discovered on-site, we reserve the right to decline removal
            of those items without affecting the rest of the job.
          </P>

          <H2>5. Scheduling &amp; Cancellations</H2>
          <UL>
            <li>
              {BUSINESS.name} offers same-day service, subject to availability. Appointments are
              scheduled for an arrival window, not an exact time, due to the nature of
              route-based, same-day scheduling.
            </li>
            <li>
              Because bookings may be confirmed shortly before arrival, we ask that Customers
              cancel or reschedule as soon as possible once they know they need to. A &ldquo;no
              access&rdquo; situation on arrival (crew arrives but cannot access items or the
              property) may be subject to a trip/service fee of <Todo>$XX</Todo>.
            </li>
            <li>
              We will notify the Customer as soon as possible of any delays or changes to the
              arrival window.
            </li>
          </UL>

          <H2>6. Property &amp; Damage</H2>
          <UL>
            <li>Our crew will take reasonable care while removing items and moving through your property.</li>
            <li>
              Before work begins, it is the Customer&apos;s responsibility to identify and
              disclose: fragile or delicate surfaces (flooring, walls, banisters, doorframes),
              tight or unusual access points, existing damage, structural concerns, and anything
              else that could affect safe removal. The Customer is responsible for the accuracy
              of all information provided regarding item weight, size, fragility, quantity, and
              access to the property.
            </li>
            <li>
              {`${BUSINESS.name} is not responsible for any damage, injury, or loss arising from: (a) the Customer's failure to disclose the conditions described above, (b) inaccurate or incomplete instructions or information provided by the Customer, (c) pre-existing damage or defects, (d) hidden or concealed hazards not reasonably visible to the crew, or (e) normal wear consistent with the type of removal requested.`}
            </li>
            <li>
              If a Customer directs the crew to proceed in a manner the crew advises against
              (e.g., a specific carry path, method, or item handling instruction), the Customer
              assumes responsibility for outcomes resulting from that instruction.
            </li>
            <li>
              Any damage claim must be reported in writing within 24 hours of service completion,
              along with photos and a description of the claimed damage. Claims not reported
              within this window are waived.
            </li>
            <li>
              The Customer agrees to release and hold harmless {BUSINESS.name}, its owners, and
              employees from claims arising out of circumstances outside the Company&apos;s
              reasonable control, including inaccurate information supplied by the Customer.
            </li>
          </UL>

          <H2>7. Disposal &amp; Donation</H2>
          <UL>
            <li>
              Items in good condition may be donated or recycled at our discretion, in accordance
              with local guidelines.
            </li>
            <li>
              The Company does not guarantee tax receipts for donated items unless specifically
              requested and arranged in advance.
            </li>
            <li>Remaining items will be disposed of at licensed facilities in compliance with applicable regulations.</li>
          </UL>

          <H2>8. Limitation of Liability</H2>
          <P>To the fullest extent permitted by law:</P>
          <UL>
            <li>
              {BUSINESS.name}&apos;s total liability for any claim of any kind arising from or
              related to this Agreement or the services performed is limited to the amount
              actually paid by the Customer for the service giving rise to the claim.
            </li>
            <li>
              We are not liable for indirect, incidental, special, or consequential damages of
              any kind, including but not limited to lost time, lost wages, emotional distress,
              or diminished property value.
            </li>
            <li>
              We are not liable for any loss, damage, or injury arising from information the
              Customer knew, or reasonably should have known, to be inaccurate or incomplete at
              the time it was provided.
            </li>
            <li>
              This limitation applies regardless of the legal theory asserted (contract,
              negligence, strict liability, or otherwise), except where such limitation is
              prohibited by applicable law.
            </li>
          </UL>

          <H2>9. Release of Ownership</H2>
          <P>
            By requesting removal of the Items, the Customer confirms ownership (or authority to
            dispose of them) and releases all rights, title, and interest in those Items to{" "}
            {BUSINESS.name} upon pickup.
          </P>

          <H2>10. Agreement to Terms</H2>
          <P>
            By booking services, providing verbal or written approval of a quote, or allowing
            work to begin, the Customer acknowledges they have read, understood, and agree to
            this Customer Service Agreement.
          </P>

          <div className="mt-8 space-y-6 rounded-2xl border border-ink/10 bg-paper-dim/50 p-6 text-sm text-ink/70">
            <p className="text-xs font-bold uppercase tracking-wide text-ink/40">
              For printed / in-person signature (not required for online bookings)
            </p>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">Customer Name</p>
              <div className="mt-2 h-px w-full max-w-sm bg-ink/20" />
            </div>
            <div className="flex flex-wrap gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">Signature</p>
                <div className="mt-2 h-px w-56 bg-ink/20" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">Date</p>
                <div className="mt-2 h-px w-32 bg-ink/20" />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                {BUSINESS.name} Representative
              </p>
              <div className="mt-2 h-px w-full max-w-sm bg-ink/20" />
            </div>
          </div>

          <p className="mt-10 border-t border-ink/10 pt-6 text-xs italic leading-relaxed text-ink/40">
            This template is provided as a starting point and does not constitute legal advice.
            Please have it reviewed by a licensed attorney in your jurisdiction before publishing
            or using it to bind customers.
          </p>
        </div>
      </section>
    </div>
  );
}
