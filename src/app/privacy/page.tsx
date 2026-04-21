import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy - Epoxy Designs LLC | Epoxy Designs, LLC",
  description:
    "Privacy Policy for Epoxy Designs LLC. Learn how we collect, use, and protect your personal information when you visit epoxydesigns.net or use our epoxy flooring services.",
  alternates: {
    canonical: "https://epoxydesigns.net/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        title="Privacy Policy"
        subtitle="Your privacy matters to us. This policy explains how Epoxy Designs LLC collects, uses, and protects your personal information."
        backgroundImage="/images/gallery/job-langdon-1.png"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Legal" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="space-y-8 text-sm leading-relaxed text-muted">
            {/* Meta info */}
            <div className="rounded-xl border border-border bg-slate-50 p-6">
              <p className="text-base font-semibold text-navy">Last Updated: February 21, 2026</p>
              <p className="mt-1 text-base font-semibold text-navy">Effective Date: February 21, 2026</p>
            </div>

            <p>
              Epoxy Designs LLC (&quot;Epoxy Designs,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy and safeguarding the personal information you share with us. This Privacy Policy describes how we collect, use, disclose, store, and protect information obtained through our website at epoxydesigns.net (the &quot;Site&quot;), as well as through phone calls, emails, text messages, in-person consultations, and any other interactions you have with our company.
            </p>
            <p>
              Epoxy Designs LLC is a professional epoxy flooring contractor based in New Hampshire, serving residential, commercial, and industrial clients throughout New England, including New Hampshire, Massachusetts, Rhode Island, Maine, and Connecticut. By accessing our Site, submitting a contact form, requesting a quote, or otherwise engaging with our services, you acknowledge that you have read and understood this Privacy Policy.
            </p>
            <p>
              If you do not agree with the terms of this Privacy Policy, please do not access or use our Site or provide us with any personal information. We encourage you to review this policy periodically, as we may update it from time to time to reflect changes in our practices, technologies, legal requirements, or other factors.
            </p>

            {/* Section 1 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">1. Information We Collect</h2>
            <p>
              We collect information in several ways depending on how you interact with our Site and our business. The types of information we collect fall into the following categories:
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">1.1 Personal Information You Provide Directly</h3>
            <p>
              When you contact us through our website contact form, by phone, by email, or in person, you may voluntarily provide personal information. This includes but is not limited to: Full name — provided when you fill out our contact form or introduce yourself during a consultation; Email address — used for correspondence, sending estimates, project updates, and follow-up communications; Phone number — used for scheduling consultations, providing estimates, and communicating project details; Physical address or project location — necessary to provide accurate estimates, schedule on-site consultations, and perform installations; Project details and descriptions — including the type of flooring service you are interested in, square footage, current floor condition, preferred colors or finishes, and timeline expectations; Photos and files uploaded — images of your current floor, space dimensions, or other files you choose to share through our contact form or via email to help us assess your project; Preferred contact method — whether you prefer to be contacted by email, phone, or text message; Payment information — billing details provided when processing payments for services rendered (handled securely through third-party payment processors).
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">1.2 Information Collected Automatically</h3>
            <p>
              When you visit our Site, certain information is collected automatically through your web browser and through cookies and similar tracking technologies. This automatically collected information may include: IP address — your Internet Protocol address, which may indicate your general geographic location; Browser type and version — the web browser you use to access our Site (e.g., Chrome, Firefox, Safari, Edge); Device information — the type of device you are using (desktop, laptop, tablet, mobile phone), screen resolution, and hardware identifiers; Operating system — the operating system running on your device (e.g., Windows, macOS, iOS, Android); Referring URLs — the website or search engine that directed you to our Site, including search terms used; Date and time of visit — when you accessed our Site and the duration of your session; Language preferences — the language settings configured in your browser.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">1.3 Analytics Data</h3>
            <p>
              We use analytics services, including Google Analytics, to understand how visitors use our Site. These tools collect information about your interactions with our Site, including: Pages visited and the order in which they were viewed; Time spent on each page and total session duration; Click patterns, scroll depth, and interaction with specific elements such as buttons, links, and forms; Bounce rate and exit pages; Conversion events (such as form submissions or phone number clicks); Geographic region based on IP address (city, state, country level).
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">1.4 Communication Records</h3>
            <p>
              We may retain records of communications between you and Epoxy Designs LLC, including: Emails — correspondence sent to and received from sales@epoxydesigns.net or any other company email address, including estimates, contracts, project updates, and general inquiries; Phone calls — records of phone conversations, including the date, time, duration, and any notes taken during the call for project coordination purposes; Text messages — SMS or text communications related to scheduling, project updates, or customer service; Contact form submissions — all data submitted through the contact form on our Site, including any attached files or photos.
            </p>

            {/* Section 2 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">2. How We Use Your Information</h2>
            <p>
              Epoxy Designs LLC uses the information we collect for the following purposes:
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">2.1 Responding to Inquiries and Providing Estimates</h3>
            <p>
              When you submit a contact form, call us, or send an email, we use your personal information to respond to your inquiry, assess your project requirements, and provide you with a detailed estimate for our epoxy flooring services. This may include reviewing photos you have submitted, evaluating the scope of work based on your project description, and preparing a customized proposal.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">2.2 Scheduling Consultations and Installations</h3>
            <p>
              We use your contact information and project details to schedule on-site consultations, coordinate installation dates, arrange material deliveries, and ensure all logistics are handled efficiently. This includes confirming appointment times, sending reminders, and coordinating access to your property.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">2.3 Communicating About Projects</h3>
            <p>
              Throughout the lifecycle of your project, we use your contact information to provide updates on project progress, communicate scheduling changes, share before-and-after photos (with your permission), send follow-up communications after installation, and address any questions or concerns you may have. This includes pre-installation preparation instructions, day-of updates, and post-installation care guidelines.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">2.4 Improving Our Website and Services</h3>
            <p>
              Analytics data and usage information help us understand how visitors interact with our Site, identify popular content, discover areas for improvement, optimize our service offerings, and enhance the overall user experience. We use this data to make informed decisions about website design, content strategy, and service development.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">2.5 Sending Marketing Communications</h3>
            <p>
              With your consent, we may send you marketing communications about our services, special offers, seasonal promotions, new service offerings, project showcases, and industry news. You can opt out of marketing communications at any time by following the unsubscribe instructions included in each email, by contacting us directly at sales@epoxydesigns.net, or by calling us at (978) 267-5448.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">2.6 Processing Payments</h3>
            <p>
              When you engage our services, we use your billing information to process payments for completed work. Payment processing is handled through secure third-party payment processors. Epoxy Designs LLC does not store your full credit card numbers or banking details on our systems. We retain only the information necessary to maintain transaction records, issue receipts, and process refunds if applicable.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">2.7 Maintaining Records for Warranty Purposes</h3>
            <p>
              We maintain project records, including your contact information, project specifications, materials used, installation dates, and before-and-after documentation, to support any warranty claims you may have. These records allow us to verify the details of your installation and provide warranty service efficiently. Warranty records include information about the specific epoxy system installed, surface preparation methods used, environmental conditions during installation, and any applicable manufacturer warranties.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">2.8 Complying with Legal Obligations</h3>
            <p>
              We may use and retain your information as necessary to comply with applicable laws, regulations, legal processes, or enforceable governmental requests. This includes maintaining business records as required by tax laws, responding to legal proceedings, and fulfilling regulatory requirements applicable to our industry in New Hampshire and other states where we operate.
            </p>

            {/* Section 3 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">3. Information Sharing &amp; Disclosure</h2>
            <p>
              Epoxy Designs LLC does not sell, rent, or trade your personal information to third parties for their marketing purposes. We may share your information only in the following limited circumstances:
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">3.1 Service Providers</h3>
            <p>
              We may share your information with trusted third-party service providers who assist us in operating our business. These service providers are contractually obligated to use your information only for the purposes for which it was shared and to maintain its confidentiality. Service providers may include: Payment processors — to securely process credit card transactions and other forms of payment; Email service providers — to send transactional emails, project updates, and marketing communications (with your consent); Analytics providers — such as Google Analytics, to analyze website traffic and usage patterns; Website hosting providers — to host and maintain our website infrastructure; Customer relationship management (CRM) tools — to manage client communications and project records.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">3.2 Subcontractors Involved in Your Project</h3>
            <p>
              In certain cases, we may engage qualified subcontractors to assist with your project. When this occurs, we may share your name, project address, project specifications, and relevant contact information with these subcontractors solely for the purpose of completing your installation. All subcontractors are vetted for professionalism and are expected to maintain the confidentiality of your information.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">3.3 Material Suppliers</h3>
            <p>
              For warranty registration purposes, we may share limited information with our material suppliers and manufacturers. This typically includes your name, project address, installation date, and the specific products used. This information is shared solely to register your flooring system under the manufacturer&apos;s warranty program and to ensure you receive the full benefits of any applicable product warranties.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">3.4 Legal Requirements</h3>
            <p>
              We may disclose your personal information if required to do so by law or in response to valid legal processes, including: Court orders, subpoenas, or other legal proceedings; Requests from law enforcement agencies or government authorities; To protect the rights, property, or safety of Epoxy Designs LLC, our customers, or the public; To investigate, prevent, or take action regarding suspected illegal activities, fraud, or potential threats.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">3.5 Business Transfers</h3>
            <p>
              In the event that Epoxy Designs LLC undergoes a merger, acquisition, reorganization, sale of assets, or bankruptcy, your personal information may be transferred as part of that transaction. In such circumstances, we will make reasonable efforts to notify you before your information is transferred and becomes subject to a different privacy policy. Any successor entity will be required to honor the commitments made in this Privacy Policy with respect to information collected prior to the transfer.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">3.6 With Your Consent</h3>
            <p>
              We may share your information with third parties when you have given us explicit consent to do so. For example, if you request that we share project photos on our website, social media accounts, or marketing materials that include identifiable information about your property, we will obtain your written consent before doing so.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">3.7 We Do NOT Sell Personal Information</h3>
            <p>
              Epoxy Designs LLC does not sell, rent, lease, or otherwise commercially distribute your personal information to third parties. We have not sold personal information in the preceding twelve (12) months and have no intention of doing so. This commitment applies to all categories of personal information we collect, including information about minors.
            </p>

            {/* Section 4 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">4. Cookies &amp; Tracking Technologies</h2>
            <p>
              Our Site uses cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand how visitors interact with our content. Cookies are small text files stored on your device by your web browser when you visit a website.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">4.1 Types of Cookies We Use</h3>
            <p>
              Essential cookies — These cookies are necessary for the basic functionality of our Site. They enable core features such as page navigation, secure form submission, and access to secure areas of the Site. Without these cookies, the Site cannot function properly. Essential cookies do not collect personal information for marketing purposes.
            </p>
            <p>
              Analytics cookies (Google Analytics) — We use Google Analytics to collect anonymized data about how visitors use our Site. Google Analytics uses cookies to track page views, session duration, traffic sources, user demographics, and other engagement metrics. This data is aggregated and anonymized, meaning it does not personally identify individual visitors. Google Analytics data helps us understand which pages are most popular, how visitors navigate through our Site, and where we can improve the user experience.
            </p>
            <p>
              Performance cookies — These cookies collect information about how you use our Site, such as which pages you visit most often, page load times, and whether you encounter any errors. Performance cookies help us improve the speed, reliability, and overall quality of our Site. The information collected is aggregated and does not identify you personally.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">4.2 How to Manage or Disable Cookies</h3>
            <p>
              Most web browsers allow you to control cookies through their settings. You can typically find cookie management options in your browser&apos;s &quot;Settings,&quot; &quot;Preferences,&quot; or &quot;Privacy&quot; menu. You can choose to block all cookies, accept all cookies, or be notified when a cookie is being set so you can decide whether to accept it. Please note that disabling certain cookies may affect the functionality of our Site and your ability to use certain features.
            </p>
            <p>
              To opt out of Google Analytics tracking specifically, you can install the Google Analytics Opt-out Browser Add-on, which is available for most major browsers.
            </p>

            <h3 className="font-heading text-xl font-bold text-navy pt-2">4.3 Do Not Track Signals</h3>
            <p>
              Some web browsers transmit &quot;Do Not Track&quot; (DNT) signals to websites indicating that the user does not wish to be tracked. Because there is currently no industry consensus on how to respond to DNT signals, our Site does not currently respond to them. We continue to monitor industry developments and may implement DNT response mechanisms in the future.
            </p>

            {/* Section 5 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">5. Data Security</h2>
            <p>
              Epoxy Designs LLC takes the security of your personal information seriously. We implement reasonable technical, administrative, and physical safeguards to protect your information from unauthorized access, disclosure, alteration, or destruction. These measures include SSL/TLS encryption for data transmitted through our Site, secure storage of physical records, access controls limiting who can view your information, regular security assessments of our website and systems, and secure disposal of records when they are no longer needed.
            </p>
            <p>
              While we strive to protect your personal information, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security but are committed to maintaining industry-standard protections for your data.
            </p>

            {/* Section 6 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">6. Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to fulfill the purposes described in this Privacy Policy, unless a longer retention period is required by law. Project records and warranty information are typically retained for the duration of the applicable warranty period plus an additional period for legal compliance. Communication records, including emails, phone call notes, and form submissions, are retained for a period consistent with our business needs and legal obligations. Analytics data is typically retained in aggregated form for up to 26 months through Google Analytics.
            </p>

            {/* Section 7 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">7. Your Rights</h2>
            <p>
              Depending on your location, you may have certain rights regarding your personal information, including: The right to access — request a copy of the personal information we hold about you; The right to correct — request correction of inaccurate or incomplete information; The right to delete — request deletion of your personal information; The right to restrict processing — request that we limit how we use your information; The right to data portability — request your information in a structured, machine-readable format; The right to object — object to our processing of your information in certain circumstances.
            </p>
            <p>
              To exercise any of these rights, please contact us at sales@epoxydesigns.net or call (978) 267-5448. We will respond to all legitimate requests within thirty (30) days.
            </p>

            {/* Section 8 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">8. Children&apos;s Privacy</h2>
            <p>
              Our services are directed toward adults and businesses. We do not knowingly collect personal information from children under the age of thirteen (13). If we become aware that we have inadvertently collected personal information from a child under thirteen, we will take steps to delete that information as quickly as possible. If you believe that a child has provided us with personal information, please contact us immediately.
            </p>

            {/* Section 9 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">9. Third-Party Links</h2>
            <p>
              Our Site may contain links to third-party websites, including social media platforms, manufacturer websites, and industry resources. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party websites you visit through links on our Site.
            </p>

            {/* Section 10 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices, technologies, legal requirements, or other factors. When we make material changes, we will update the &quot;Last Updated&quot; date at the top of this page. We encourage you to review this policy periodically to stay informed about how we protect your information.
            </p>

            {/* Section 11 */}
            <h2 className="font-heading text-2xl font-bold text-navy pt-4">11. Contact Us</h2>
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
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
