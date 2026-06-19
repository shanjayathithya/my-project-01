import { SectionHeading } from "@/components/ui/section-heading";
import { RequestForm } from "@/components/forms/request-form";

export function RequestSection() {
  return (
    <section id="request" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Start a Project"
            title="Send a clear brief and receive a fast project response."
            copy="Share your contact details, preferred service, references, budget, and timeline so the team can review the request and respond with the next steps."
          />
          <div className="mt-8 space-y-4 text-sm leading-7 text-slate-700">
            <p>Submissions are validated, protected against spam, and can be delivered by email to the business inbox.</p>
            <p>When database storage is enabled, every request is also available in the backoffice for follow-up and status updates.</p>
          </div>
        </div>
        <RequestForm />
      </div>
    </section>
  );
}
