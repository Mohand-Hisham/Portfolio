"use client";
import useContactForm from "../../components/useContactForm";

export default function ContactForm() {
  const { onSubmit, isSending, message } = useContactForm();
  return (
    <form onSubmit={onSubmit}>
      <label>
        Name <input type="text" name="name" autoComplete="name" required />
      </label>
      <label>
        Email <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Message <textarea name="message" rows="6" required />
      </label>
      <div className="send">
        <button type="submit" className="button" disabled={isSending}>
          {isSending ? "Sending" : "Send message"}
        </button>
        <p role="status">{message}</p>
      </div>
    </form>
  );
}
