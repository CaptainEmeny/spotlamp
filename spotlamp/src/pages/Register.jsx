import Card from "../components/Card.jsx"
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
  username: "",
  email: "",
  password: "",
  confirmPassword: ""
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

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password
        })
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          "The registration service returned an unexpected response. Check that the server is running and try again."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      navigate("/login");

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
            <div className="text-lg">Register</div>
            <input className="border input-control" type="text" name="username" placeholder="Username" value={form.username}
              onChange={handleChange} autoComplete="username" required />
            <input className="border input-control" type="email" name="email" placeholder="E-mail" value={form.email}
              onChange={handleChange} autoComplete="email" required />
            <input className="border input-control" type="password" name="password" placeholder="Password" value={form.password}
              onChange={handleChange} autoComplete="new-password" minLength={8} required />
            <input className="border input-control" type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword}
              onChange={handleChange} autoComplete="new-password" required />

            {error && (
              <p className="text-red-500" role="alert">
                {error}
              </p>
            )}

            <button className="btn btn-lg btn-blue border rounded-xl" type="submit" disabled={submitting}>
              {submitting ? "Registering..." : "Register"}
            </button>
          </form>
        </Card>
      </div>
    </>
  );
}
