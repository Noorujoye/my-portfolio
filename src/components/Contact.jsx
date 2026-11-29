import { useState } from "react";
import { profile, socials } from "../data/portfolio";

const formatHandle = (url) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const contactLinks = [
  {
    label: "Email",
    value: socials.email,
    href: socials.email ? `mailto:${socials.email}` : "",
    icon: "bi-envelope",
  },
  {
    label: "GitHub",
    value: socials.github ? formatHandle(socials.github) : "",
    href: socials.github,
    icon: "bi-github",
  },
  {
    label: "LinkedIn",
    value: socials.linkedin ? formatHandle(socials.linkedin) : "",
    href: socials.linkedin,
    icon: "bi-linkedin",
  },
  {
    label: "X (Twitter)",
    value: socials.twitter ? `@${socials.twitter.split("/").pop()}` : "",
    href: socials.twitter,
    icon: "bi-twitter-x",
  },
  {
    label: "LeetCode",
    value: socials.leetcode ? formatHandle(socials.leetcode) : "",
    href: socials.leetcode,
    icon: "bi-code-slash",
  },
].filter((item) => item.value && item.href);

const WEB3FORMS_KEY = "cb7da503-6aae-48be-9748-2b0d750700c8";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  if (!profile.contactMessage && contactLinks.length === 0) return null;

  const handleCopyEmail = async () => {
    if (!socials.email) return;
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${socials.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_KEY);
      formData.append("from_name", `${profile.name || "Portfolio"} Contact Form`);
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("replyto", form.email);
      formData.append("subject", form.subject || `Portfolio enquiry from ${form.name}`);
      formData.append("message", form.message);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setStatus({
          type: "success",
          text: "Message sent! I will get back to you soon.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({
          type: "error",
          text:
            data.message ||
            "Failed to send message. Please try emailing directly.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message
          ? `Network error: ${err.message}`
          : "Network error. Please try again or email directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Contact</h2>
        {profile.contactMessage && <p>{profile.contactMessage}</p>}
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4 align-items-stretch">
          {contactLinks.length > 0 && (
            <div className={socials.email ? "col-lg-5" : "col-12"}>
              <div className="info-wrap h-100 d-flex flex-column justify-content-between">
                <div className="d-flex flex-column gap-4">
                  {contactLinks.map((item) => (
                    <a
                      className="info-item d-flex align-items-center"
                      href={item.href}
                      key={item.label}
                      target={item.label === "Email" ? undefined : "_blank"}
                      rel={item.label === "Email" ? undefined : "noreferrer"}
                    >
                      <i className={`bi ${item.icon}`} aria-hidden="true" />
                      <div className="min-w-0">
                        <h3>{item.label}</h3>
                        <p>{item.value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {socials.email && (
                  <div className="mt-4 pt-3 border-top d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm rounded-pill px-3"
                      onClick={handleCopyEmail}
                    >
                      <i
                        className={`bi ${copied ? "bi-check2" : "bi-clipboard"} me-1`}
                        aria-hidden="true"
                      />
                      {copied ? "Email copied!" : "Copy email"}
                    </button>
                    <a
                      href={`mailto:${socials.email}`}
                      className="btn btn-primary btn-sm rounded-pill px-3"
                    >
                      <i className="bi bi-send me-1" aria-hidden="true" />
                      Open mail app
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {socials.email && (
            <div className={contactLinks.length > 0 ? "col-lg-7" : "col-12"}>
              <form
                className="php-email-form h-100 d-flex flex-column justify-content-between"
                onSubmit={handleSubmit}
              >
                <div className="row gy-3">
                  <div className="col-md-6">
                    <label
                      htmlFor="contact-name"
                      className="form-label visually-hidden"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label
                      htmlFor="contact-email"
                      className="form-label visually-hidden"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Your Email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label
                      htmlFor="contact-subject"
                      className="form-label visually-hidden"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      className="form-control"
                      placeholder="Subject (e.g. Backend Role / Collaboration)"
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label
                      htmlFor="contact-message"
                      className="form-label visually-hidden"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      className="form-control"
                      placeholder="Write your message..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="mt-4 text-center">
                  {status.text && (
                    <p
                      className={`small mb-2 ${status.type === "error" ? "text-danger" : "text-success"}`}
                    >
                      {status.text}
                    </p>
                  )}
                  <button type="submit" disabled={submitting}>
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
