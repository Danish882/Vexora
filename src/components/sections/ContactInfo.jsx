import { Mail, Phone, Clock } from "lucide-react";
import GlassCard from "../ui/GlassCard.jsx";
import { siteConfig } from "../../data/siteConfig.js";

function Row({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-4">
      <span className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
        <Icon size={20} strokeWidth={1.6} stroke="url(#brandGrad)" />
      </span>
      <div>
        <div className="text-sm text-muted">{label}</div>
        <div className="font-medium text-navy">{children}</div>
      </div>
    </div>
  );
}

export default function ContactInfo() {
  const c = siteConfig.contact;
  return (
    <GlassCard className="grid gap-5 p-6">
      <Row icon={Mail} label="Email">
        {c.emails.map((m) => <a key={m} href={`https://mail.google.com/mail/?view=cm&fs=1&to=${m}`} target="_blank" rel="noopener noreferrer" className="block hover:underline">{m}</a>)}
      </Row>
      <Row icon={Phone} label="Phone">
        <a href={`tel:${c.phone.replace(/[^+\d]/g, "")}`} className="hover:underline">{c.phone}</a>
      </Row>
      <Row icon={Clock} label="Response Time">
        <span className="flex items-center gap-2">{c.responseTime.replace("Response Time: ", "")}
          {c.online && <span className="flex items-center gap-1 text-sm text-green-600"><span className="h-2 w-2 rounded-full bg-green-500" />Online</span>}
        </span>
      </Row>
    </GlassCard>
  );
}
