import { useState } from "react";
import Card from "../components/Card.jsx";

export default function StylistForm() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const password = fields.get("password");

    setMessage("");
    if (password !== fields.get("confirmPassword")) {
      setMessage("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/stylists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          location: fields.get("location"),
          email: fields.get("email"),
          password,
          specialties: fields.get("specialties"),
          bio: fields.get("bio"),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error?.message || "Could not save the stylist.");
      }

      form.reset();
      setMessage("Stylist registered successfully.");
    } catch (error) {
      setMessage(error.message || "Could not connect to the server.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container">
      <Card styleNames="mx-auto p-2">
        <form className="box" onSubmit={handleSubmit}>
          <div className="text-lg">Stylist Registration</div>

          <input
            name="name"
            className="border input-control"
            type="text"
            placeholder="Salon Name"
            required
          />
          <input
            name="location"
            className="border input-control"
            type="text"
            placeholder="Location"
            required
          />
          <input
            name="email"
            className="border input-control"
            type="email"
            placeholder="E-mail"
            autoComplete="email"
            required
          />
          <input
            name="password"
            className="border input-control"
            type="password"
            placeholder="Password (at least 8 characters)"
            minLength={8}
            autoComplete="new-password"
            required
          />
          <input
            name="confirmPassword"
            className="border input-control"
            type="password"
            placeholder="Confirm Password"
            autoComplete="new-password"
            required
          />
          <textarea
            name="specialties"
            className="border big-input"
            placeholder="Specialties"
            required
          />
          <textarea
            name="bio"
            className="border big-input"
            placeholder="Bio"
          />
          {message && <p role="status">{message}</p>}
          <button
            type="submit"
            className="btn btn-lg btn-blue border rounded-xl"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Register"}
          </button>
        </form>
      </Card>
    </div>
  );
}
