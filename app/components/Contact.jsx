import { useState } from "react";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "1c1892b9-74bf-4f41-99ce-57bbfd93dcf5");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");
  };

  return (
    <section
      id="contact"
      className="section grid gap-12 lg:grid-cols-2 lg:gap-20"
    >
      <div>
        <h2 className="heading">Let&apos;s talk about your project</h2>
        <p className="mt-4 max-w-md text-lg text-muted">
          I&apos;d love to hear from you! If you have any questions, comments or
          feedback, please use the form, or email me directly.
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
          <textarea rows="6" name="message" className="field" />
        </label>
        <div className="flex items-center gap-5">
          <button type="submit" className="btn btn-solid">
            Send message
          </button>
          <p role="status">{result}</p>
        </div>
      </form>
    </section>
  );
};

export default Contact;
