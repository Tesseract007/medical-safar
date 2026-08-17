import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | Medical Safar",
  description:
    "Disclaimer — Medical Safar. Independent MBBS and medical college admission guidance across India. We are not affiliated with any college, do not guarantee admission, and all figures are indicative.",
};

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      <article className="prose prose-invert mx-auto max-w-4xl px-6 py-16 text-gray-700 dark:text-gray-300">
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
          Disclaimer
        </h1>
        <p className="mb-2 text-base leading-relaxed text-gray-600 dark:text-gray-400">
          Medical Safar is an independent medical-admission guidance and
          counselling service. This page explains what we do, what we don&apos;t
          do, and how to use the information you find here.
        </p>
        <p className="mb-10 text-sm text-gray-500 dark:text-gray-500">
          Last updated <time dateTime="2026-05-15">May 15, 2026</time>
        </p>

        <p className="mb-12 leading-relaxed">
          By using <strong className="text-slate-900 dark:text-white">medicalsafar.com</strong> you
          accept this disclaimer. We help students and families explore MBBS, BDS
          and other medical colleges and plan their NEET counselling — we are{" "}
          <strong className="text-slate-900 dark:text-white">not an admission office</strong> and
          we do not control any admission decision.
        </p>

        <section id="who-we-are" className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            Who We Are
          </h2>
          <p className="mb-4 leading-relaxed">
            Medical Safar is an independent medical-admission guidance and
            counselling firm based in Bengaluru, India. We help students and
            families understand medical admissions across India through one-to-one
            counselling, college research, and information sharing for MBBS, BDS
            and PG programmes.
          </p>
          <p className="leading-relaxed">
            Everything published on this website is intended as general guidance
            and educational information. It is not a substitute for direct
            verification with the colleges, universities, or counselling
            authorities involved.
          </p>
        </section>

        <section id="guidance-not-admission" className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            Guidance, Not Admission
          </h2>
          <p className="mb-4 leading-relaxed">
            We are not the admission office, official representative, agent, or
            affiliate of any college or university referred to on this website,
            unless we have stated that explicitly. Logos, names and information
            about institutions appear here only to help students compare and
            decide.
          </p>
          <p className="mb-4 leading-relaxed">
            Our role is limited to{" "}
            <strong className="text-slate-900 dark:text-white">guidance and counselling</strong>:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              Sharing information about colleges, courses, eligibility, fees,
              quotas, and historical cutoff trends
            </li>
            <li>
              Personalised counselling on course choice, college fit, and
              application strategy
            </li>
            <li>
              Helping students prepare documents and understand NEET-UG counselling
              rounds
            </li>
            <li>
              Pointing students to the correct official portals and authorities
              (KEA, MCC, NMC, RGUHS, etc.)
            </li>
          </ul>
          <p className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 leading-relaxed text-gray-700 dark:text-gray-300">
            <strong className="text-slate-900 dark:text-white">We do not</strong> issue
            admission letters, allot seats, collect institutional fees, or
            guarantee a place in any college. Those decisions are made entirely by
            the colleges and the relevant counselling authorities, strictly on
            NEET-UG merit and the rules in force.
          </p>
        </section>

        <section id="no-guarantees" className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            No Guaranteed Outcomes
          </h2>
          <p className="mb-4 leading-relaxed">
            Admission to any college, university or programme depends on factors
            that are outside our control, including:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              Your NEET-UG score, All-India rank, academic record, and overall
              profile
            </li>
            <li>
              Seat availability, category quotas, domicile, and institutional
              reservation rules
            </li>
            <li>
              Year-on-year changes in cutoffs, eligibility, fee slabs and
              counselling rules
            </li>
            <li>
              Decisions of the institution and the relevant counselling authority
              (e.g. KEA, MCC, etc.)
            </li>
          </ul>
          <p className="leading-relaxed">
            Any opinion, estimate, or shortlist we share is our best-effort
            guidance and should not be treated as a promise of admission. Be
            cautious of anyone — including any third party — who claims to
            &quot;guarantee&quot; an MBBS or BDS seat.
          </p>
        </section>

        <section id="information-accuracy" className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            Accuracy of Information
          </h2>
          <p className="mb-4 leading-relaxed">
            We make a sincere effort to keep college fees, cutoffs, seat matrices,
            course details, and related information accurate and current. However,
            this information is sourced from public records, prior years&apos;
            counselling data, and our own research — and it changes frequently.
          </p>
          <p className="mb-4 leading-relaxed">
            Before you take any decision based on what you read here, please:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Verify directly with the college&apos;s official admissions website</li>
            <li>
              Cross-check with the official counselling portal (KEA, MCC, RGUHS,
              NMC, etc.)
            </li>
            <li>
              Confirm fee structures, bonds and seat matrices for the current
              academic year
            </li>
          </ul>
          <p className="leading-relaxed">
            Medical Safar is not liable for losses, missed opportunities, or other
            consequences arising from reliance on outdated or incorrect information
            presented on this site.
          </p>
        </section>

        <section id="estimates" className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            Fee &amp; Cutoff Estimates
          </h2>
          <p className="mb-4 leading-relaxed">
            Any rank, cutoff, or fee estimates published on or shared through this
            website are{" "}
            <strong className="text-slate-900 dark:text-white">indicative only</strong>. They are
            based on previous years&apos; published NEET counselling and fee data
            and are intended to help students shortlist options for further
            consideration.
          </p>
          <p className="leading-relaxed">
            These figures are not a confirmation of admission or of the fee you
            will actually pay. Final admission and fees depend entirely on the
            official KEA / MCC counselling rounds and the rules and notified fee
            structures in force in that admission year.
          </p>
        </section>

        <section id="third-party" className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            Third-Party Links
          </h2>
          <p className="mb-4 leading-relaxed">
            This website links to college websites, government portals, social
            media, and other external resources for your convenience. We do not
            control these websites and we are not responsible for their content,
            availability, or privacy practices.
          </p>
          <p className="leading-relaxed">
            Please review the terms and privacy policies of any third-party site
            you visit through a link on this website.
          </p>
        </section>

        <section id="not-professional-advice" className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            Not Professional Advice
          </h2>
          <p className="leading-relaxed">
            Information on this website is general in nature and does not
            constitute legal, financial, medical, or other professional advice. Our
            counsellors share guidance based on experience with NEET-UG and medical
            admissions; this is not a substitute for advice from a qualified
            professional on matters specific to your circumstances.
          </p>
        </section>

        <section id="liability" className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            Limitation of Liability
          </h2>
          <p className="mb-4 leading-relaxed">
            To the maximum extent permitted by applicable law, Medical Safar, its
            founders, counsellors, employees, and partners shall not be liable for
            any direct, indirect, incidental, or consequential loss arising from:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Use of, or inability to use, this website or our services</li>
            <li>Errors, inaccuracies, or omissions in any information published here</li>
            <li>
              Decisions taken based on guidance, estimates, or shortlists shared by
              us
            </li>
            <li>
              The acts or omissions of any college, counselling authority, or third
              party
            </li>
          </ul>
        </section>

        <section id="changes" className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            Updates to This Disclaimer
          </h2>
          <p className="leading-relaxed">
            We may update this disclaimer from time to time as our services evolve
            or as required by law. The &quot;Last updated&quot; date at the top of
            this page reflects the most recent revision. Continued use of the
            website after an update means you accept the revised disclaimer.
          </p>
        </section>

        <section id="contact" className="mb-4">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
            Contact Us
          </h2>
          <p className="mb-4 leading-relaxed">
            If anything on this page is unclear or you&apos;d like to talk to a
            counsellor before making a decision, we&apos;re happy to help.
          </p>
          <div className="rounded-xl border border-slate-200 bg-black/[0.02] p-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
              Get in touch with Medical Safar
            </h3>
            <p className="mb-4 leading-relaxed">
              Our team is available Monday to Saturday, 10:00 AM – 7:00 PM IST.
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:info@medicalsafar.in"
                  className="text-emerald-600 underline-offset-2 hover:underline dark:text-emerald-400"
                >
                  info@medicalsafar.in
                </a>
              </li>
              <li>
                <a
                  href="tel:+918971751158"
                  className="text-emerald-600 underline-offset-2 hover:underline dark:text-emerald-400"
                >
                  +91-89717-51158
                </a>
              </li>
              <li>Geddalahalli, Bengaluru, Karnataka 560094</li>
            </ul>
          </div>
        </section>
      </article>
    </main>
  );
}
