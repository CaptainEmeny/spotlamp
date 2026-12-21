import Card from "../components/Card.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(form)
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          "The login service returned an unexpected response. Check the server."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      navigate("/account-landing");
    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="container">
        <Card styleNames={`mx-auto p-2`}>
          <form className="box" onSubmit={handleSubmit}>
            <div className="text-lg">Login</div>
            <input className="border input-control" type="email" name="email" placeholder="E-mail"
              value={form.email} onChange={handleChange} autoComplete="email" required />
            <input className="border input-control" type="password" name="password" placeholder="Password"
              value={form.password} onChange={handleChange} autoComplete="current-password" required />

            {error && (
              <p className="text-red-500" role="alert">
                {error}
              </p>
            )}

            <button className="btn btn-lg btn-blue border rounded-xl" type="submit" disabled={submitting}>
              {submitting ? "Logging in..." : "Login"}
            </button>
          </form>
        </Card>
      </div>
    </>
  );
}
