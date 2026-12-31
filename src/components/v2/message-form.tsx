"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { type FormEvent, useState } from "react";
import { cx } from "@/components/ui";
import { topics } from "@/content/v2-contact";
import { button } from "./parts";

const control = "mt-2 block w-full border border-ink-500 bg-white px-4 py-3.5 text-lg text-ink-900 focus:outline-2 focus:outline-offset-2 focus:outline-brand-600";

/**
 * Opens the visitor's own email app with the message filled in, addressed by topic, so nothing passes through this site.
 * For anyone without an email app, the message can then be copied. Without JavaScript the browser fills in the email from
 * the "subject" and "body" fields by itself.
 *
 * TODO(client): to send straight from the page instead, the Center needs an email service and an inbox for the messages.
 */
export function MessageForm() {
  const [sent, setSent] = useState<{ to: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    const topic = topics.find((t) => t.name === field("subject")) ?? topics[topics.length - 1];
    const text = [field("body"), [field("name"), field("phone")].filter(Boolean).join("\n")].join("\n\n");
    setSent({ to: topic.to, text });
    setCopied(false);
    // Line breaks in an email link are CRLF.
    window.location.href = `mailto:${topic.to}?subject=${encodeURIComponent(topic.name)}&body=${encodeURIComponent(text.replace(/\r?\n/g, "\r\n"))}`;
  }

  async function copy() {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent.text);
      setCopied(true);
    } catch {
      // Not allowed to copy: the message is on the page to select.
    }
  }

  return (
    <form action={`mailto:${topics[topics.length - 1].to}`} method="get" onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <label className="font-semibold sm:col-span-2">
        What’s it about?
        <select name="subject" className={cx(control, "font-normal")}>
          {topics.map((topic) => (
            <option key={topic.name}>{topic.name}</option>
          ))}
        </select>
      </label>
      <label className="font-semibold">
        Your name
        <input name="name" required autoComplete="name" className={cx(control, "font-normal")} />
      </label>
      <label className="font-semibold">
        Your phone <span className="font-normal text-ink-700">(optional)</span>
        <input name="phone" type="tel" autoComplete="tel" className={cx(control, "font-normal")} />
      </label>
      <label className="font-semibold sm:col-span-2">
        Your message
        {/* Longer than this, and some email apps cut the message off. */}
        <textarea name="body" required rows={6} maxLength={1500} className={cx(control, "font-normal")} />
      </label>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
        <button className={cx(button, "cursor-pointer bg-brand-600 text-white hover:bg-brand-700")}>
          Open in my email <ArrowUpRight className="size-5" />
        </button>
        <p className="max-w-[34ch] leading-snug text-ink-700">Your email app opens with this filled in. Then press send.</p>
      </div>
      <div role="status" className="sm:col-span-2">
        {sent && (
          <div className="border-l-4 border-sun-400 bg-white p-5 sm:p-6">
            <p className="text-lg font-semibold">Did your email app open?</p>
            <p className="mt-1 leading-relaxed text-ink-700">
              If it didn’t, copy your message and email it to{" "}
              <a href={`mailto:${sent.to}`} className="font-semibold text-ink-900 underline underline-offset-4">
                {sent.to}
              </a>
              .
            </p>
            <p className="mt-4 whitespace-pre-wrap break-words border border-ink-100 p-4 leading-relaxed">{sent.text}</p>
            <button
              type="button"
              onClick={copy}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 border-2 border-ink-900 px-5 py-2.5 font-semibold transition-colors hover:bg-ink-900 hover:text-white"
            >
              {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
              {copied ? "Copied" : "Copy message"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
