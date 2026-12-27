import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import GlassCard from "../ui/GlassCard.jsx";
import GradientButton from "../ui/GradientButton.jsx";
import { services } from "../../data/services.js";

const options = [...services.map((s) => s.title), "Other"];
const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [params] = useSearchParams();
  const preselected = services.find((s) => s.id === params.get("service"))?.title ?? "";
  const [values, setValues] = useState({ name: "", email: "", service: preselected, message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    if (!values.email.trim()) e.email = "Please enter your email.";
    else if (!emailRx.test(values.email)) e.email = "Enter a valid email address.";
    if (!values.service) e.service = "Please choose a project type.";
    if (!values.message.trim()) e.message = "Please describe your project.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!key) {
      setStatus("error");
      setErrorMsg("The contact form is not connected yet (missing VITE_WEB3FORMS_KEY).");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `New enquiry from ${values.name}`,
          name: values.name, email: values.email,
          project_type: values.service, message: values.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Request failed");
      setStatus("success");
      setValues({ name: "", email: "", service: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg("Message not sent. Please try again or email us directly.");
    }
  };

  const Err = ({ id }) => errors[id] ? <p id={`${id}-err`} className="mt-1 text-sm text-red-500">{errors[id]}</p> : null;
  const a11y = (id) => ({ "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-err` : undefined });

  return (
    <GlassCard className="p-6">
      <form onSubmit={onSubmit} noValidate className="grid gap-4">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block font-medium text-navy">Your Name</label>
            <input id="name" className="field" placeholder="John Doe" value={values.name} onChange={set("name")} autoComplete="name" {...a11y("name")} />
            <Err id="name" />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block font-medium text-navy">Email Address</label>
            <input id="email" type="email" className="field" placeholder="hello@example.com" value={values.email} onChange={set("email")} autoComplete="email" {...a11y("email")} />
            <Err id="email" />
          </div>
        </div>
        <div>
          <label htmlFor="service" className="mb-2 block font-medium text-navy">Project Type</label>
          <select id="service" className="field" value={values.service} onChange={set("service")} {...a11y("service")}>
            <option value="">Select a service (Web, App, Marketing...)</option>
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          <Err id="service" />
        </div>
        <div>
          <label htmlFor="message" className="mb-2 block font-medium text-navy">Tell us about your vision</label>
          <textarea id="message" rows={4} className="field resize-y" placeholder="Describe your project goal, scope, or questions..." value={values.message} onChange={set("message")} {...a11y("message")} />
          <Err id="message" />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <GradientButton type="submit" disabled={status === "loading"} arrow={status !== "loading"}>
            {status === "loading" ? <><Loader2 className="animate-spin" size={18} /> Sending...</> : "Send Message"}
          </GradientButton>
          <div role="status" aria-live="polite" className="text-sm">
            {status === "success" && <span className="flex items-center gap-2 text-green-600"><CheckCircle2 size={18} /> Message sent. We will reply soon.</span>}
            {status === "error" && <span className="flex items-center gap-2 text-red-500"><AlertCircle size={18} /> {errorMsg}</span>}
          </div>
        </div>
      </form>
    </GlassCard>
  );
}
