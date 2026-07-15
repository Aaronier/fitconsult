import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import API_URL from "@/config/api";
import { toast } from "sonner";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const body = new FormData();
      body.append("email", formData.email);
      body.append("password", formData.password);

      const response = await fetch(`${API_URL}/login.php`, {
        method: "POST",
        body,
        credentials: "include",
      });

      const result = await response.json();

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success("Welcome back!");

      navigate("/admin/dashboard");

    } catch (err) {
      console.error(err);
      toast.error("Unable to login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Login</title>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <section className="flex-grow flex items-center justify-center py-20">

          <div className="w-full max-w-md rounded-2xl border bg-card p-8 shadow">

            <h1 className="text-3xl font-bold mb-2">
              Recruitment Admin
            </h1>

            <p className="text-muted-foreground mb-8">
              Sign in to manage applicants.
            </p>

            <form
              onSubmit={handleLogin}
              className="space-y-5"
            >
              <input
                className="w-full border rounded-md p-3"
                placeholder="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />

              <input
                className="w-full border rounded-md p-3"
                placeholder="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
              />

              <Button
                className="w-full"
                type="submit"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>

            </form>

          </div>

        </section>

        <Footer />
      </div>
    </>
  );
}