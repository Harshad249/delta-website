import { getCompany, getServices } from "@/lib/cms";
import { EnquiryForm } from "./EnquiryForm";

/** Server wrapper: loads the service list and contact details from the CMS for the enquiry form. */
export async function Enquiry({ serviceSlug }: { serviceSlug?: string }) {
  const [services, company] = await Promise.all([getServices(), getCompany()]);
  const defaultService = serviceSlug ? services.find((s) => s.slug === serviceSlug)?.shortTitle : undefined;
  return (
    <EnquiryForm
      serviceNames={services.map((s) => s.shortTitle)}
      defaultService={defaultService}
      phone={company.primaryPhone.display}
      email={company.email}
    />
  );
}
