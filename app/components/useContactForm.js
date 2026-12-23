import { useState } from "react";

const MESSAGES = {
  sent: "Thanks, your message was sent.",
  failed:
    "Your message didn\u2019t send. Try again, or use the email address on this page.",
};

/** `onSent` runs after a message was really delivered. */
export default function useContactForm(onSent) {
  const [status, setStatus] = useState("idle");

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "1c1892b9-74bf-4f41-99ce-57bbfd93dcf5");

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.message);
      form.reset();
      setStatus("sent");
      onSent?.();
    } catch {
      // What they wrote stays in the form.
      setStatus("failed");
    }
  };

  return { onSubmit, isSending: status === "sending", message: MESSAGES[status] };
}
