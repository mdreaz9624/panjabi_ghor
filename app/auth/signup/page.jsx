"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Button,
  Card,
  Input,
  Label,
  Form,
  Alert,
  Separator,
} from "@heroui/react";
import {
  Eye,
  EyeSlash,
  LogoFacebook,
  CircleCheck,
  TriangleExclamation,
} from "@gravity-ui/icons";

import { authClient } from "../../lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    area: "",
    companyName: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSocialSignIn = async (provider) => {
    setPopup(null);
    try {
      await authClient.signIn.social({
        provider,
        callbackURL: "/dashboard",
      });
    } catch {
      setPopup({
        type: "error",
        message: `Failed to connect with ${provider}. Please try again.`,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPopup(null);

    if (formData.password.length < 8) {
      setPopup({
        type: "error",
        message: "Password must be at least 8 characters long.",
      });
      setLoading(false);
      return;
    }

    const { error } = await authClient.signUp.email({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      area: formData.area,
      companyName: formData.companyName || undefined,
      image: formData.image || undefined,
    });

    setLoading(false);

    if (error) {
      setPopup({
        type: "error",
        message: error.message || "Email already exists or details are invalid.",
      });
      return;
    }

    setPopup({
      type: "success",
      message: "Sign up successful! Redirecting to dashboard...",
    });
    setTimeout(() => router.push("/dashboard"), 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      {popup && (
        <div className="fixed top-5 right-5 z-50 w-full max-w-sm">
          <Alert status={popup.type === "success" ? "success" : "danger"}>
            <Alert.Indicator>
              {popup.type === "success" ? (
                <CircleCheck className="size-5" />
              ) : (
                <TriangleExclamation className="size-5" />
              )}
            </Alert.Indicator>
            <Alert.Content>
              <Alert.Title>
                {popup.type === "success" ? "Success" : "Error"}
              </Alert.Title>
              <Alert.Description>{popup.message}</Alert.Description>
            </Alert.Content>
          </Alert>
        </div>
      )}

      <Card className="w-full max-w-md p-6 shadow-lg">
        <Card.Header className="flex flex-col gap-1 pb-4">
          <Card.Title className="text-2xl font-bold">Create an Account</Card.Title>
          <Card.Description>
            Enter your details below to register
          </Card.Description>
        </Card.Header>

        <Card.Content className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              type="button"
              onPress={() => handleSocialSignIn("google")}
              className="w-full flex items-center justify-center gap-2"
            >
              {/* ✅ ADDED: Inline Google SVG Icon */}
              <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
              </svg>
              Google
            </Button>
            <Button
              variant="outline"
              type="button"
              onPress={() => handleSocialSignIn("facebook")}
              className="w-full flex items-center justify-center gap-2"
            >
              <LogoFacebook className="size-4" />
              Facebook
            </Button>
          </div>

          <div className="flex items-center gap-3 my-1">
            <Separator className="flex-1" />
            <span className="text-xs text-muted uppercase">Or with email</span>
            <Separator className="flex-1" />
          </div>

          <Form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Full name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">Password *</Label>
              <div className="relative flex items-center">
                <Input
                  id="password"
                  name="password"
                  type={isVisible ? "text" : "password"}
                  placeholder="At least 8 characters"
                  required
                  className="pr-10 w-full"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setIsVisible((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 text-muted hover:text-foreground"
                >
                  {isVisible ? (
                    <EyeSlash className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="area">Area *</Label>
              <Input
                id="area"
                name="area"
                type="text"
                placeholder="Your area or city"
                required
                value={formData.area}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="companyName">Company Name (Optional)</Label>
              <Input
                id="companyName"
                name="companyName"
                type="text"
                placeholder="Company name"
                value={formData.companyName}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="image">Image URL (Optional)</Label>
              <Input
                id="image"
                name="image"
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={formData.image}
                onChange={handleChange}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              isDisabled={loading}
              className="w-full mt-2"
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </Button>
          </Form>
        </Card.Content>

        <Card.Footer className="flex justify-center pt-4">
          <p className="text-sm text-muted">
            Already have an account?{" "}
            <Link href="signin" className="text-accent font-medium hover:underline">
              Sign In
            </Link>
          </p>
        </Card.Footer>
      </Card>
    </div>
  );
}