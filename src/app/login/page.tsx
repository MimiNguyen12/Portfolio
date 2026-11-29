import Link from "next/link";
import LoginForm from "@/app/components/login-form";
import SiteNav from "@/app/components/site-nav";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  const initialError =
    error === "callback" || error === "configuration" ? error : undefined;
  const isConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );

  return (
    <main className="page-shell">
      <SiteNav />
      <section className="login-section">
        <LoginForm
          initialError={initialError}
          isConfigured={isConfigured}
        />
        <Link className="login-back-link" href="/">
          Back to portfolio
        </Link>
      </section>
    </main>
  );
}
