import useContactForm from "./useContactForm";

const Contact = () => {
  const { onSubmit, isSending, message } = useContactForm();

  return (
    <section
      id="contact"
      className="section grid gap-12 lg:grid-cols-2 lg:gap-20"
    >
      <div>
        <h2 className="heading">Hiring, or have a project in mind?</h2>
        <p className="mt-4 max-w-md text-lg text-muted">
          Tell me what you&apos;re working on and what you need. The form goes
          straight to my inbox, or you can email me.
        </p>
        <a
          href="mailto:mohandhisham4@gmail.com"
          className="mt-6 inline-block py-2 text-lg font-medium underline underline-offset-4 hover:decoration-2"
        >
          mohandhisham4@gmail.com
        </a>
      </div>

      <form onSubmit={onSubmit} className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 font-medium">
            Name
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              className="field"
            />
          </label>
          <label className="grid gap-2 font-medium">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              className="field"
            />
          </label>
        </div>
        <label className="grid gap-2 font-medium">
          Message
          <textarea rows="6" name="message" required className="field" />
        </label>
        <div className="flex items-center gap-5">
          <button
            type="submit"
            disabled={isSending}
            className="btn btn-solid shrink-0"
          >
            {isSending ? "Sending" : "Send message"}
          </button>
          <p role="status">{message}</p>
        </div>
      </form>
    </section>
  );
};

export default Contact;
