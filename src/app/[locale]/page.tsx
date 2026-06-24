import { redirect } from "next/navigation";

interface HomeProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomeProps) {
  const { locale } = await params;
  redirect(`/${locale}/landing`);
}
