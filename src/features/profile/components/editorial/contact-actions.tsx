"use client";

import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";

import { useIsClient } from "@/hooks/use-is-client";

import { USER } from "../../data/user";

export function ContactActions() {
  const ready = useIsClient();
  const [status, setStatus] = useState("");
  const email = ready ? atob(USER.email) : "";
  return (
    <div className="contact-actions">
      <div className="contact-email-row">
        <a
          className="contact-email"
          href={ready ? `mailto:${email}` : undefined}
          aria-label={ready ? `Email ${email}` : "Email Abhishek"}
        >
          {ready ? email : "Email Abhishek"}
          <ArrowUpRightIcon aria-hidden="true" />
        </a>
        <button
          type="button"
          className="icon-button"
          disabled={!ready}
          aria-label="Copy email address"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(email);
              setStatus("Email address copied");
            } catch {
              setStatus("Could not copy. Use the email link instead.");
            }
          }}
        >
          {status === "Email address copied" ? (
            <CheckIcon size={18} aria-hidden="true" />
          ) : (
            <CopyIcon size={18} aria-hidden="true" />
          )}
        </button>
      </div>
      <p className="copy-status folio-label" role="status">
        {status}
      </p>
    </div>
  );
}
