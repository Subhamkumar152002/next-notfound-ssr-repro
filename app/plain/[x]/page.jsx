import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { x } = await params;
  if (x !== "ok") notFound();
  return <p>ok</p>;
}
