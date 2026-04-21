import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Terms of Service - Epoxy Designs LLC | Epoxy Designs, LLC",
  description:
    "Terms of Service for Epoxy Designs LLC. Read our terms and conditions governing the use of our website and professional epoxy flooring services across New England.",
  alternates: {
    canonical: "https://epoxydesigns.net/terms",
  },
};

export default function TermsPage() {
  return (
    <main>
      <PageHero
        title="Terms of Service"
        subtitle="Please read these Terms of Service carefully before using our website or engaging our professional epoxy flooring services."
        backgroundImage="/images/gallery/job-langdon-1.png"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Legal" },
          { label: "Terms of Service" },
        ]}
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="space-y-8 text-sm leading-relaxed text-muted">
            {/* Meta info */}
            <div className="rounded-xl border border-border bg-slate-50 p-6">
              <p className="text-base font-semibold text-navy">Effective Date: February 21, 2026</p>
              <p className="mt-1 text-base font-semibold text-navy">Last Updated: February 21, 2026</p>
            </div>

            <p>
              These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement between you (&quot;Client,&quot; &quot;you,&quot; or &quot;your&quot;) and Epoxy Designs LLC (&quot;Epoxy Designs,&quot; &quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), a limited liability company organized under the laws of the State of New Hampshire. These Terms govern your use of the Epoxy Designs website located at epoxydesigns.net (the &quot;Website&quot;) and your engagement of our professional epoxy flooring installation and related services (the &quot;Services&quot;). By accessing or using our Website or engaging our Services, you acknowledge that you have read, understood, and agree to be bound by these Terms in their entirety.
            </p>

            {/* Section 1 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or otherwise using the Epoxy Designs website, submitting a request for an estimate, scheduling a consultation, or engaging our professional epoxy flooring services in any capacity, you expressly agree to be bound by these Terms of Service, our Privacy Policy, and any additional terms, conditions, or policies referenced herein or provided to you in connection with a specific project.
            </p>
            <p>
              If you do not agree with any provision of these Terms, you must immediately discontinue use of the Website and refrain from engaging our Services. Your continued use of the Website or Services following the posting of any changes to these Terms constitutes your acceptance of such changes.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Age Requirement</h3>
            <p>
              You must be at least eighteen (18) years of age to use our Website or engage our Services. If you are under the age of eighteen (18), you may only use our Website or engage our Services with the involvement and consent of a parent or legal guardian. By using our Website or engaging our Services, you represent and warrant that you meet this age requirement.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Authority to Bind</h3>
            <p>
              If you are accessing our Website or engaging our Services on behalf of a company, organization, partnership, or other legal entity, you represent and warrant that you have the full legal authority to bind that entity to these Terms. In such cases, &quot;you&quot; and &quot;your&quot; shall refer to and include that entity, and you personally represent that you are authorized to accept these Terms on behalf of that entity.
            </p>

            {/* Section 2 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">2. Description of Services</h2>
            <p>
              Epoxy Designs LLC is a professional resinous flooring company specializing in the installation, repair, and maintenance of high-performance epoxy flooring systems for residential, commercial, and industrial applications. We provide comprehensive flooring solutions designed to protect, enhance, and transform concrete surfaces throughout the New England region.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Flooring Systems &amp; Coatings</h3>
            <p>
              Our service offerings include, but are not limited to, the following epoxy flooring systems and coating applications: Metallic Epoxy Flooring — high-end, reflective designer floors with unique three-dimensional effects; Flake (Chip) Epoxy Flooring — decorative vinyl flake broadcast systems for garages, showrooms, and commercial spaces; Quartz Epoxy Flooring — broadcast quartz aggregate systems offering exceptional durability and slip resistance; Neat (Solid) Epoxy Flooring — smooth, solid-color high-build epoxy coatings for clean, uniform surfaces; Sand Broadcast Epoxy Systems — textured anti-slip coatings ideal for commercial and industrial environments; Slurry Coat Systems — trowel-applied mortar systems for heavy-duty industrial floor rehabilitation; Urethane Cement Flooring — thermal-shock-resistant systems for commercial kitchens, breweries, and food processing facilities; ESD (Electrostatic Dissipative) Flooring — static-control flooring for electronics manufacturing, server rooms, and sensitive environments; Sealed Concrete — penetrating sealers and topical coatings for concrete protection and enhancement; Wood Coatings — protective epoxy and polyurethane coatings for wood surfaces and substrates; Epoxy Cove Base — seamless, integrated cove base installations for wall-to-floor transitions; Countertop Coatings — decorative and protective epoxy coatings for countertop surfaces.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Floor Preparation Services</h3>
            <p>
              Proper surface preparation is the foundation of every successful epoxy installation. Our floor preparation services include: Concrete Grinding — diamond grinding to profile and prepare concrete surfaces for optimal coating adhesion; Coating Removal — mechanical removal of existing paints, sealers, adhesives, and failed coatings; Moisture Mitigation — testing and installation of moisture vapor barriers to protect epoxy systems from substrate moisture; Crack and Joint Repair — filling, routing, and stabilizing concrete cracks, control joints, and expansion joints; Shot Blasting — abrasive blast surface profiling for large-scale commercial and industrial floor preparation; Concrete Patching and Leveling — repair of spalls, divots, and uneven surfaces to ensure a smooth, uniform substrate.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Service Area</h3>
            <p>
              Epoxy Designs LLC is headquartered in New Hampshire and proudly serves clients throughout the New England region, including the following states: Massachusetts (MA), New Hampshire (NH), Rhode Island (RI), Maine (ME), Connecticut (CT). Service availability in specific towns, cities, or regions may vary. Please contact us to confirm availability in your area.
            </p>

            {/* Section 3 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">3. Free Estimates &amp; Pricing</h2>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Free Consultations and Estimates</h3>
            <p>
              Epoxy Designs offers free on-site consultations and project estimates at no cost or obligation to the Client. During the consultation, our team will assess the condition of your concrete substrate, discuss your design preferences, review available flooring system options, and provide a preliminary pricing estimate based on the information gathered.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Estimate Validity and Binding Nature</h3>
            <p>
              All estimates provided by Epoxy Designs are non-binding and are intended for informational purposes only. Estimates are valid for a period of thirty (30) calendar days from the date of issuance. After the thirty (30) day period, estimates may be subject to revision based on changes in material costs, labor availability, or project scope. An estimate does not constitute a contract or a binding agreement to perform work.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Final Pricing and Contracts</h3>
            <p>
              Final pricing for all projects will be confirmed and documented in a written contract or formal project proposal. The written contract will detail the full scope of work, materials to be used, project timeline, total cost, payment terms, and any applicable warranty provisions. No work will commence until a written contract has been executed by both parties.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Price Adjustments</h3>
            <p>
              Prices quoted in estimates and proposals are subject to change due to fluctuations in the cost of raw materials (including epoxy resins, hardeners, pigments, aggregates, topcoats, and other consumables), changes in supplier pricing, and variations in labor costs. Epoxy Designs will make reasonable efforts to honor quoted prices but reserves the right to adjust pricing prior to contract execution if material costs change significantly.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Unforeseen Conditions</h3>
            <p>
              Additional charges may apply for unforeseen conditions discovered during surface preparation or installation, including but not limited to: Excessive moisture vapor emissions from the concrete substrate requiring moisture mitigation; Contamination of the concrete surface (oil, grease, chemical spills, paint, or adhesives) requiring additional preparation; Pre-existing structural issues such as severe cracking, spalling, heaving, or settling of the concrete slab; Discovery of hazardous materials (asbestos, lead-based paint) requiring specialized abatement; Substrate conditions that differ materially from those observed during the initial consultation; Inadequate concrete strength or composition requiring additional preparation or alternative installation methods.
            </p>
            <p>
              In the event that unforeseen conditions are discovered, Epoxy Designs will promptly notify the Client, explain the additional work required, and provide a revised cost estimate before proceeding. The Client will have the option to approve the additional work or modify the project scope.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Sales Tax</h3>
            <p>
              All applicable state and local sales taxes will be added to the final project cost in accordance with the tax laws of the state in which the Services are performed. Tax rates and applicability vary by state and jurisdiction. The Client is responsible for all applicable taxes unless a valid tax exemption certificate is provided prior to project commencement.
            </p>

            {/* Section 4 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">4. Project Scheduling &amp; Site Access</h2>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Site Access and Work Area Preparation</h3>
            <p>
              The Client must provide Epoxy Designs and its installation crew with full, unobstructed access to the designated work area for the entire duration of the project, including any necessary preparation, installation, and cure periods. Access must be available during normal business hours and, where applicable, during extended hours as agreed upon in the project contract.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Client Preparation Responsibilities</h3>
            <p>
              Prior to the scheduled start date of the project, the Client is responsible for ensuring the following conditions are met: The workspace must be completely cleared of all personal items, furniture, storage materials, equipment, and any other obstructions; All vehicles must be removed from garages, driveways, or other areas that could impede access to the work area; Shelving units, wall-mounted items, and any fixtures within or adjacent to the work area should be removed or protected as advised during the consultation; The Client must provide adequate electrical power supply, including at minimum one (1) dedicated 20-amp electrical circuit in reasonable proximity to the work area for grinding equipment, vacuums, lighting, and other installation tools; The work area must be reasonably clean and free of standing water, excessive debris, or materials that could interfere with surface preparation; The Client must provide access to running water when required for certain preparation and installation processes.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Weather and Environmental Conditions</h3>
            <p>
              The installation schedule is subject to weather conditions and material cure requirements. Epoxy flooring systems require specific temperature and humidity ranges for proper application and curing. The minimum ambient and substrate temperature for most epoxy installations is fifty degrees Fahrenheit (50°F / 10°C). Installations are generally not recommended when temperatures fall below this threshold or when excessive humidity is present, as these conditions can compromise adhesion, cure times, and the final quality of the flooring system.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">HVAC and Climate Control</h3>
            <p>
              The Client must ensure that heating, ventilation, and air conditioning (HVAC) systems are fully operational and available for use during and after the installation process. Proper temperature and humidity control is critical for achieving optimal curing conditions and ensuring the longevity and performance of the installed flooring system. The Client shall maintain the HVAC system in accordance with any specific instructions provided by the Epoxy Designs installation team.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Scheduling Delays</h3>
            <p>
              Epoxy Designs will make every reasonable effort to adhere to the agreed-upon project schedule. However, delays may occur due to weather conditions, material availability, supplier lead times, or other factors beyond our control. In the event of a delay, Epoxy Designs will communicate promptly with the Client to reschedule at the earliest available date. Epoxy Designs shall not be held liable for any losses, costs, or damages resulting from scheduling delays.
            </p>

            {/* Section 5 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">5. Surface Preparation &amp; Existing Conditions</h2>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Importance of Surface Preparation</h3>
            <p>
              All epoxy flooring installations require thorough and proper concrete surface preparation as a prerequisite for adhesion, performance, and longevity. Surface preparation is the single most critical factor in determining the success and durability of any resinous flooring system. Epoxy Designs utilizes professional-grade diamond grinding equipment, shot blasting, and other mechanical profiling methods to achieve the appropriate concrete surface profile (CSP) for each specific coating system.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Assessment of Existing Conditions</h3>
            <p>
              Pre-existing concrete defects and conditions will be assessed during the initial consultation and again at the commencement of surface preparation. These conditions may include, but are not limited to: Cracks (hairline, structural, settlement, or shrinkage cracks); Spalling, flaking, or deteriorating concrete surfaces; Previous coatings, sealers, paints, adhesives, or other surface treatments; Moisture vapor emissions from the concrete substrate; Oil, grease, chemical, or other surface contamination; Uneven surfaces, high spots, low spots, or grade inconsistencies; Efflorescence (mineral salt deposits on the concrete surface); Expansion joints, control joints, and saw-cut joints.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Pre-Existing Structural Defects</h3>
            <p>
              Epoxy Designs is not responsible for pre-existing structural defects in the concrete substrate, including but not limited to foundation settlement, structural cracking, slab heaving, or deterioration caused by age, environmental exposure, or improper original construction. While we will make every reasonable effort to address cosmetic and surface-level defects as part of the preparation process, epoxy coatings are surface treatments and do not repair or reinforce the structural integrity of the underlying concrete.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Moisture Vapor Testing and Mitigation</h3>
            <p>
              Moisture vapor emission testing (such as calcium chloride testing per ASTM F1869 or relative humidity testing per ASTM F2170) may be required prior to installation to assess moisture conditions in the concrete substrate. If testing reveals moisture vapor emission rates that exceed the acceptable limits for the specified coating system, moisture mitigation measures will be recommended. Moisture mitigation is performed at additional cost to the Client and will be detailed in a separate proposal or change order.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Existing Coating Removal</h3>
            <p>
              If the concrete substrate has existing coatings, sealers, paints, or adhesives that must be removed prior to the installation of the new epoxy system, this removal work will be performed at additional cost to the Client. The scope and cost of coating removal will depend on the type, thickness, adhesion strength, and area of the existing coating. Removal costs will be detailed in the project contract or a change order.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Concrete Strength Requirements</h3>
            <p>
              The concrete substrate must meet minimum compressive strength requirements to support an epoxy flooring system. If the concrete is found to be below required strength thresholds during preparation, additional measures may be necessary, including the use of alternative coating systems or additional surface preparation techniques. These measures may result in additional costs, which will be communicated to the Client before proceeding.
            </p>

            {/* Section 6 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">6. Warranty</h2>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Standard Warranty Coverage</h3>
            <p>
              Epoxy Designs LLC provides a warranty on materials and workmanship for all professionally installed flooring systems. The specific warranty terms, duration, and coverage will be detailed in your project contract. Standard warranty coverage typically includes: Delamination or peeling of the coating system from the properly prepared substrate; Premature wear or deterioration under normal use conditions; Manufacturing defects in the coating materials as determined by the product manufacturer; Workmanship defects related to the installation process.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Warranty Exclusions</h3>
            <p>
              The warranty does not cover damage caused by: Misuse, abuse, or neglect of the flooring system, including but not limited to dragging heavy objects, impact damage, or chemical exposure beyond the system&apos;s rated resistance; Modifications, repairs, or alterations made by anyone other than Epoxy Designs LLC; Pre-existing concrete conditions, structural defects, or substrate movement; Damage caused by flooding, standing water, or excessive moisture not present at the time of installation; Normal wear and tear consistent with the intended use and traffic level; Damage caused by improper maintenance or failure to follow recommended care guidelines; Changes in the concrete substrate, including settling, cracking, or heaving, that occur after installation.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">Warranty Claims Process</h3>
            <p>
              To file a warranty claim, the Client must contact Epoxy Designs LLC in writing within the warranty period, providing a description of the issue, photographs of the affected area, and the original project contract or invoice. Epoxy Designs will inspect the claimed deficiency and, if determined to be a covered warranty issue, will repair or remedy the defective area at no additional cost to the Client.
            </p>

            {/* Section 7 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">7. Payment Terms</h2>
            <p>
              Payment terms will be specified in the project contract. Standard payment terms include: A deposit may be required to secure the project schedule and order materials; Progress payments may be required for larger commercial or industrial projects; Final payment is due upon completion of the installation and client acceptance; Accepted payment methods include check, credit card, and other methods as agreed upon.
            </p>
            <p>
              Late payments may be subject to a late fee of one and one-half percent (1.5%) per month on the outstanding balance. Epoxy Designs reserves the right to suspend work on any project for which payments are not received in accordance with the agreed-upon schedule.
            </p>

            {/* Section 8 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">8. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, Epoxy Designs LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from or related to the Services, including but not limited to loss of profits, loss of business, loss of revenue, business interruption, or any other economic loss, regardless of whether such damages were foreseeable. In no event shall Epoxy Designs&apos; total liability exceed the total amount paid by the Client for the specific Services giving rise to the claim.
            </p>

            {/* Section 9 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">9. Indemnification</h2>
            <p>
              The Client agrees to indemnify, defend, and hold harmless Epoxy Designs LLC, its officers, directors, employees, and agents from and against any and all claims, liabilities, damages, losses, costs, and expenses (including reasonable attorney&apos;s fees) arising from or related to: The Client&apos;s breach of these Terms; The Client&apos;s failure to prepare the work area as specified; Any misrepresentation made by the Client regarding project conditions; The Client&apos;s use of the installed flooring system in a manner not intended or recommended.
            </p>

            {/* Section 10 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">10. Intellectual Property</h2>
            <p>
              All content on the Epoxy Designs website, including but not limited to text, graphics, logos, images, photographs, videos, and software, is the property of Epoxy Designs LLC and is protected by applicable intellectual property laws. You may not reproduce, distribute, modify, create derivative works from, or commercially exploit any content from our Website without our express written permission.
            </p>

            {/* Section 11 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">11. Website Use</h2>
            <p>
              You agree to use our Website only for lawful purposes and in accordance with these Terms. You agree not to: Use the Website in any way that violates any applicable laws or regulations; Attempt to gain unauthorized access to any portion of the Website or any systems or networks connected to the Website; Use any automated means, including bots, scrapers, or spiders, to access or collect data from the Website; Interfere with or disrupt the Website or any services provided through the Website; Upload or transmit any viruses, malware, or other harmful code through the Website.
            </p>

            {/* Section 12 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">12. Governing Law &amp; Dispute Resolution</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the State of New Hampshire, without regard to its conflict of law provisions. Any disputes arising from or related to these Terms or the Services shall first be attempted to be resolved through good-faith negotiation between the parties. If negotiation is unsuccessful, disputes shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association, conducted in the State of New Hampshire.
            </p>

            {/* Section 13 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">13. Force Majeure</h2>
            <p>
              Epoxy Designs shall not be liable for any failure or delay in performing its obligations under these Terms where such failure or delay results from circumstances beyond its reasonable control, including but not limited to acts of God, natural disasters, severe weather events, pandemics, supply chain disruptions, material shortages, labor disputes, governmental actions, or other force majeure events.
            </p>

            {/* Section 14 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">14. Changes to Terms</h2>
            <p>
              Epoxy Designs reserves the right to modify or update these Terms at any time. Changes will be posted on this page with an updated &quot;Last Updated&quot; date. Your continued use of the Website or Services after any changes constitutes your acceptance of the revised Terms. We encourage you to review these Terms periodically.
            </p>

            {/* Section 15 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">15. Severability</h2>
            <p>
              If any provision of these Terms is found to be unenforceable or invalid by a court of competent jurisdiction, that provision shall be limited or eliminated to the minimum extent necessary so that these Terms shall otherwise remain in full force and effect.
            </p>

            {/* Section 16 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">16. Entire Agreement</h2>
            <p>
              These Terms, together with any applicable project contract and the Privacy Policy, constitute the entire agreement between you and Epoxy Designs LLC regarding the use of the Website and the Services, and supersede any prior agreements or understandings.
            </p>

            {/* Section 17 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">17. Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <p>
              Epoxy Designs LLC<br />
              Email: sales@epoxydesigns.net<br />
              Phone: (978) 267-5448<br />
              Website: epoxydesigns.net
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
