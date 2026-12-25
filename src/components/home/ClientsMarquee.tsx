import { getClients, mediaUrl } from "@/lib/cms";
import type { Client } from "@/payload-types";
import { Photo } from "../Photo";
import { SectionHeading } from "../SectionHeading";

function Tile({ client, hidden }: { client: Client; hidden?: boolean }) {
  return (
    <li
      className="relative h-[140px] w-[200px] shrink-0 overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-[0_10px_24px_rgba(15,36,71,0.12)]"
      aria-hidden={hidden || undefined}
      title={client.name}
    >
      <Photo src={mediaUrl(client.logo)} alt={client.name} label={client.name} fit="contain" sizes="200px" />
    </li>
  );
}

export async function ClientsMarquee() {
  const clients = await getClients();
  return (
    <section className="bg-brand-50 py-20" aria-labelledby="clients-heading">
      <div className="mb-12 px-6">
        <SectionHeading eyebrow="Trusted by" title="Our Clients" id="clients-heading" align="center" />
        <p className="mx-auto mt-4 max-w-[620px] text-center font-body text-muted">
          Aerospace, automotive, defence, medical and appliance manufacturers in India and abroad.
        </p>
      </div>
      <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto">
        {/* Rendered twice so the scroll loops seamlessly; the copy is hidden from screen readers. */}
        <ul className="animate-marquee flex w-max gap-5 px-2.5 py-2">
          {clients.map((c) => <Tile key={c.id} client={c} />)}
          {clients.map((c) => <Tile key={`${c.id}-dup`} client={c} hidden />)}
        </ul>
      </div>
    </section>
  );
}
