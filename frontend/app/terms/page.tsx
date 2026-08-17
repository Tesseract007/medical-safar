import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Medical Safar",
  description:
    "Terms and Conditions — Medical Safar. The agreement governing your use of our website and our independent MBBS, BDS and medical college admission guidance services across India.",
};

const h2 = "mb-4 text-2xl font-semibold text-slate-900 dark:text-white";
const h3 = "mb-3 mt-6 text-lg font-semibold text-slate-900 dark:text-white";
const p = "mb-4 leading-relaxed";
const ul = "mb-4 list-disc space-y-2 pl-6";
const strong = "text-slate-900 dark:text-white";
const link =
  "text-emerald-600 underline-offset-2 hover:underline dark:text-emerald-400";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      <article className="prose prose-invert mx-auto max-w-4xl px-6 py-16 text-gray-700 dark:text-gray-300">
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mb-2 text-base leading-relaxed text-gray-600 dark:text-gray-400">
          The agreement between you and Medical Safar when you visit this website
          or use our independent MBBS, BDS and medical college admission guidance
          and counselling services across India. Please read it before continuing.
        </p>
        <p className="mb-10 text-sm text-gray-500 dark:text-gray-500">
          Last updated <time dateTime="2026-05-15">May 15, 2026</time>
        </p>

        <p className="mb-12 leading-relaxed">
          Please read these terms and conditions carefully before using Our
          Service. Your access to and use of the Service is conditioned on Your
          acceptance of and compliance with these Terms and Conditions.
        </p>

        <section id="definitions" className="mb-12">
          <h2 className={h2}>Interpretation &amp; Definitions</h2>
          <h3 className={h3}>Interpretation</h3>
          <p className={p}>
            The words whose initial letters are capitalized have meanings defined
            under the following conditions. The following definitions shall have
            the same meaning regardless of whether they appear in singular or in
            plural.
          </p>
          <h3 className={h3}>Definitions</h3>
          <p className={p}>For the purposes of these Terms and Conditions:</p>
          <ul className={ul}>
            <li>
              <strong className={strong}>Affiliate</strong> means an entity that
              controls, is controlled by, or is under common control with a party,
              where &quot;control&quot; means ownership of 50% or more of the
              shares, equity interest or other securities entitled to vote for
              election of directors or other managing authority.
            </li>
            <li>
              <strong className={strong}>Country</strong> refers to: Karnataka,
              India
            </li>
            <li>
              <strong className={strong}>Company</strong> (referred to as either
              &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or
              &quot;Our&quot; in these Terms and Conditions) refers to Medical
              Safar, Geddalahalli, Bengaluru, Karnataka 560094.
            </li>
            <li>
              <strong className={strong}>Counselling Authorities</strong> means the
              bodies that conduct medical admission counselling and allot seats —
              including the Karnataka Examinations Authority (KEA), the Medical
              Counselling Committee (MCC) for deemed and All-India Quota seats,
              the National Medical Commission (NMC), and the individual colleges
              and universities — none of which are controlled by the Company.
            </li>
            <li>
              <strong className={strong}>Device</strong> means any device that can
              access the Service such as a computer, a cell phone or a digital
              tablet.
            </li>
            <li>
              <strong className={strong}>Service</strong> refers to the Website and
              the medical admission guidance and counselling assistance provided
              by the Company.
            </li>
            <li>
              <strong className={strong}>Terms and Conditions</strong> (also
              referred to as &quot;Terms&quot;) means these Terms and Conditions,
              including any documents expressly incorporated by reference, which
              govern Your access to and use of the Service and form the entire
              agreement between You and the Company regarding the Service.
            </li>
            <li>
              <strong className={strong}>Third-Party Social Media Service</strong>{" "}
              means any services or content (including data, information, products
              or services) provided by a third party that is displayed, included,
              made available, or linked to through the Service.
            </li>
            <li>
              <strong className={strong}>Website</strong> refers to Medical Safar,
              accessible from{" "}
              <a href="https://www.medicalsafar.com/" className={link}>
                https://www.medicalsafar.com/
              </a>
              .
            </li>
            <li>
              <strong className={strong}>You</strong> means the individual
              accessing or using the Service — including a student, parent or
              guardian — or the company or other legal entity on behalf of which
              such individual is accessing or using the Service, as applicable.
            </li>
          </ul>
        </section>

        <section id="acknowledgment" className="mb-12">
          <h2 className={h2}>Acknowledgment</h2>
          <p className={p}>
            These are the Terms and Conditions governing the use of this Service
            and the agreement between You and the Company. These Terms and
            Conditions set out the rights and obligations of all users regarding
            the use of the Service.
          </p>
          <p className={p}>
            Your access to and use of the Service is conditioned on Your
            acceptance of and compliance with these Terms and Conditions. These
            Terms and Conditions apply to all visitors, users and others who
            access or use the Service.
          </p>
          <p className={p}>
            By accessing or using the Service You agree to be bound by these Terms
            and Conditions. If You disagree with any part of these Terms and
            Conditions then You may not access the Service.
          </p>
          <p className={p}>
            If You are a student under the age of 18, You confirm that a parent or
            legal guardian has read and accepted these Terms on Your behalf and is
            engaging Our Service for You.
          </p>
          <p className="leading-relaxed">
            Your access to and use of the Service is also subject to Our{" "}
            <Link href="/privacy" className={link}>
              Privacy Policy
            </Link>
            , which describes how We collect, use, and disclose personal
            information, including the NEET-related and contact details You share
            with Us. Please read Our Privacy Policy carefully before using Our
            Service.
          </p>
        </section>

        <section id="nature" className="mb-12">
          <h2 className={h2}>Nature of Our Services</h2>
          <p className={p}>
            Medical Safar is an{" "}
            <strong className={strong}>
              independent admission guidance and counselling firm
            </strong>
            . We help NEET-qualified students and their families understand the
            medical admission process across India — including state (incl. KEA),
            deemed and All-India Quota (MCC), management and NRI seats for MBBS,
            BDS and PG programmes — and assist with shortlisting, registration,
            choice-filling and document preparation.
          </p>
          <p className={p}>
            We are{" "}
            <strong className={strong}>
              not a college, university or counselling authority
            </strong>
            , and we are not officially affiliated with, endorsed by, or acting as
            an agent of any institution listed on the Service unless explicitly
            stated in writing. Any college names, logos or images referenced on
            the Service belong to their respective institutions and are used for
            informational purposes only.
          </p>
          <p className="leading-relaxed">
            Information We provide about fees, cut-offs, ranks, seat matrices,
            eligibility and counselling schedules is indicative, drawn from public
            and historical sources, and may change without notice. The official
            notifications of KEA, MCC, NMC and the respective institutions are the
            only authoritative source, and You agree to verify all such details
            independently before acting on them.
          </p>
        </section>

        <section id="no-guarantee" className="mb-12">
          <h2 className={h2}>No Guarantee of Admission</h2>
          <p className={p}>
            You expressly acknowledge and agree that{" "}
            <strong className={strong}>
              the Company does not, and cannot, guarantee admission to any
              medical, dental or other college, course, seat type or quota.
            </strong>{" "}
            Our role is limited to guidance, information and procedural
            assistance.
          </p>
          <p className={p}>
            All seats are allotted solely by the Counselling Authorities strictly
            on the basis of NEET merit, category, domicile, applicable reservation
            policy, seat availability and the rules of each counselling round.
            Final admission decisions rest entirely with KEA, MCC and the
            respective institutions, over which the Company has no control or
            influence.
          </p>
          <p className={p}>
            You agree to be wary of any promise of a &quot;guaranteed&quot;,
            &quot;confirmed&quot; or &quot;blocked&quot; seat, whether made by Us
            or by any third party — no such guarantee is valid, and the Company
            never makes one. Engaging Our Service in no way improves, alters or
            circumvents the merit-based allotment conducted by the Counselling
            Authorities.
          </p>
          <p className="leading-relaxed">
            Payment of any consultation or service fee to the Company, where
            applicable, is consideration for guidance and assistance only and is
            not a payment towards any seat, donation or admission, and does not
            entitle You to any seat or admission outcome.
          </p>
        </section>

        <section id="third-party" className="mb-12">
          <h2 className={h2}>Links to Other Websites</h2>
          <p className={p}>
            Our Service may contain links to third-party websites or services —
            including those of KEA, MCC, NMC, universities and colleges — that are
            not owned or controlled by the Company.
          </p>
          <p className={p}>
            The Company has no control over, and assumes no responsibility for,
            the content, privacy policies, or practices of any third-party
            websites or services. You further acknowledge and agree that the
            Company shall not be responsible or liable, directly or indirectly,
            for any damage or loss caused or alleged to be caused by or in
            connection with the use of or reliance on any such content, goods or
            services available on or through any such websites or services.
          </p>
          <p className="leading-relaxed">
            We strongly advise You to read the terms and conditions and privacy
            policies of any third-party websites or services that You visit, and
            to rely only on official counselling portals for registration and seat
            allotment.
          </p>
        </section>

        <section id="social" className="mb-12">
          <h2 className={h2}>Links from a Third-Party Social Media Service</h2>
          <p className={p}>
            The Service may display, include, make available, or link to content
            or services provided by a Third-Party Social Media Service. A
            Third-Party Social Media Service is not owned or controlled by the
            Company, and the Company does not endorse or assume responsibility for
            any Third-Party Social Media Service.
          </p>
          <p className="leading-relaxed">
            You acknowledge and agree that the Company shall not be responsible or
            liable, directly or indirectly, for any damage or loss caused or
            alleged to be caused by or in connection with Your access to or use of
            any Third-Party Social Media Service, including any content, goods, or
            services made available through them. Your use of any Third-Party
            Social Media Service is governed by that Third-Party Social Media
            Service&apos;s terms and privacy policies.
          </p>
        </section>

        <section id="termination" className="mb-12">
          <h2 className={h2}>Termination</h2>
          <p className={p}>
            We may terminate or suspend Your access immediately, without prior
            notice or liability, for any reason whatsoever, including without
            limitation if You breach these Terms and Conditions.
          </p>
          <p className="leading-relaxed">
            Upon termination, Your right to use the Service will cease
            immediately.
          </p>
        </section>

        <section id="liability" className="mb-12">
          <h2 className={h2}>Limitation of Liability</h2>
          <p className={p}>
            Notwithstanding any damages that You might incur, the entire liability
            of the Company and any of its suppliers under any provision of these
            Terms and Your exclusive remedy for all of the foregoing shall be
            limited to the amount actually paid by You to the Company for the
            guidance services in question, or, if You have not paid anything, to a
            maximum of INR 5,000.
          </p>
          <p className={p}>
            To the maximum extent permitted by applicable law, in no event shall
            the Company or its suppliers be liable for any special, incidental,
            indirect, or consequential damages whatsoever (including, but not
            limited to, damages for loss of an admission, seat or counselling
            round, loss of fees, loss of data or other information, for business
            interruption, for personal injury, loss of privacy arising out of or
            in any way related to the use of or inability to use the Service, or
            reliance on any information provided through it), even if the Company
            or any supplier has been advised of the possibility of such damages
            and even if the remedy fails of its essential purpose.
          </p>
          <p className="leading-relaxed">
            Where applicable law does not allow the exclusion of implied
            warranties or limitation of liability for incidental or consequential
            damages, the Company&apos;s liability will be limited to the greatest
            extent permitted by law.
          </p>
        </section>

        <section id="warranties" className="mb-12">
          <h2 className={h2}>&quot;AS IS&quot; and &quot;AS AVAILABLE&quot; Disclaimer</h2>
          <p className={p}>
            The Service is provided to You &quot;AS IS&quot; and &quot;AS
            AVAILABLE&quot; and with all faults and defects without warranty of
            any kind. To the maximum extent permitted under applicable law, the
            Company, on its own behalf and on behalf of its Affiliates and its and
            their respective licensors and service providers, expressly disclaims
            all warranties, whether express, implied, statutory or otherwise, with
            respect to the Service, including all implied warranties of
            merchantability, fitness for a particular purpose, title and
            non-infringement, and warranties that may arise out of course of
            dealing, course of performance, usage or trade practice. Without
            limitation to the foregoing, the Company provides no warranty or
            undertaking, and makes no representation of any kind that the Service
            will meet Your requirements, achieve any intended admission or result,
            be compatible or work with any other software, applications, systems
            or services, operate without interruption, meet any performance or
            reliability standards or be error free or that any errors or defects
            can or will be corrected.
          </p>
          <p className={p}>
            Without limiting the foregoing, neither the Company nor any of the
            Company&apos;s providers makes any representation or warranty of any
            kind, express or implied: (i) as to the operation or availability of
            the Service, or the information, content, and materials included
            thereon; (ii) that the Service will be uninterrupted or error-free;
            (iii) as to the accuracy, reliability, or currency of any information
            or content provided through the Service, including fees, cut-offs,
            ranks and counselling schedules; or (iv) that the Service, its
            servers, the content, or e-mails sent from or on behalf of the Company
            are free of viruses, scripts, trojan horses, worms, malware, timebombs
            or other harmful components.
          </p>
          <p className="leading-relaxed">
            Some jurisdictions do not allow the exclusion of certain types of
            warranties or limitations on applicable statutory rights of a
            consumer, so some or all of the above exclusions and limitations may
            not apply to You. But in such a case the exclusions and limitations
            set forth in this section shall be applied to the greatest extent
            enforceable under applicable law.
          </p>
        </section>

        <section id="governing-law" className="mb-12">
          <h2 className={h2}>Governing Law</h2>
          <p className="leading-relaxed">
            The laws of the Country, excluding its conflicts of law rules, shall
            govern these Terms and Your use of the Service. Your use of the
            Service may also be subject to other local, state, or national laws of
            India.
          </p>
        </section>

        <section id="disputes" className="mb-12">
          <h2 className={h2}>Disputes Resolution</h2>
          <p className="leading-relaxed">
            If You have any concern or dispute about the Service, You agree to
            first try to resolve the dispute informally by contacting the Company.
            Any disputes that cannot be resolved informally shall be subject to
            the exclusive jurisdiction of the courts at Bengaluru, Karnataka.
          </p>
        </section>

        <section id="severability" className="mb-12">
          <h2 className={h2}>Severability &amp; Waiver</h2>
          <h3 className={h3}>Severability</h3>
          <p className={p}>
            If any provision of these Terms is held to be unenforceable or
            invalid, such provision will be changed and interpreted to accomplish
            the objectives of such provision to the greatest extent possible under
            applicable law and the remaining provisions will continue in full
            force and effect.
          </p>
          <h3 className={h3}>Waiver</h3>
          <p className="leading-relaxed">
            Except as provided herein, the failure to exercise a right or to
            require performance of an obligation under these Terms shall not
            affect a party&apos;s ability to exercise such right or require such
            performance at any time thereafter nor shall the waiver of a breach
            constitute a waiver of any subsequent breach.
          </p>
        </section>

        <section id="translation" className="mb-12">
          <h2 className={h2}>Translation Interpretation</h2>
          <p className={p}>
            These Terms and Conditions may have been translated if We have made
            them available to You on our Service.
          </p>
          <p className="leading-relaxed">
            You agree that the original English text shall prevail in the case of
            a dispute.
          </p>
        </section>

        <section id="changes" className="mb-12">
          <h2 className={h2}>Changes to These Terms and Conditions</h2>
          <p className={p}>
            We reserve the right, at Our sole discretion, to modify or replace
            these Terms at any time. If a revision is material We will make
            reasonable efforts to provide at least 30 days&apos; notice prior to
            any new terms taking effect. What constitutes a material change will
            be determined at Our sole discretion.
          </p>
          <p className="leading-relaxed">
            By continuing to access or use Our Service after those revisions
            become effective, You agree to be bound by the revised terms. If You
            do not agree to the new terms, in whole or in part, please stop using
            the Service.
          </p>
        </section>

        <section id="contact" className="mb-4">
          <h2 className={h2}>Contact Us</h2>
          <p className={p}>
            If you have any questions about these Terms and Conditions, You can
            contact us:
          </p>
          <div className="rounded-xl border border-slate-200 bg-black/[0.02] p-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
              Talk to Medical Safar
            </h3>
            <p className="mb-4 leading-relaxed">
              Geddalahalli, Bengaluru – 560094 · Mon to Sat, 10 AM – 7 PM IST.
            </p>
            <ul className="space-y-2">
              <li>
                <a href="mailto:info@medicalsafar.in" className={link}>
                  info@medicalsafar.in
                </a>
              </li>
              <li>
                <a href="tel:+918971751158" className={link}>
                  +91 89717 51158
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918971751158"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>
        </section>
      </article>
    </main>
  );
}
