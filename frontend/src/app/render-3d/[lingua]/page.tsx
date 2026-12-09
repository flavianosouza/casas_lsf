import { notFound } from "next/navigation";
import Pagina from "../Pagina";
import { metaRender } from "../meta";
import { OUTRAS, type Lingua } from "../i18n";

export const dynamicParams = false;
export function generateStaticParams() {
  return OUTRAS.map((lingua) => ({ lingua }));
}

type P = { params: Promise<{ lingua: string }> };

export async function generateMetadata({ params }: P) {
  const { lingua } = await params;
  return metaRender((OUTRAS.includes(lingua as never) ? lingua : "en") as Lingua);
}

export default async function Render3DLingua({ params }: P) {
  const { lingua } = await params;
  if (!OUTRAS.includes(lingua as never)) notFound();
  return <Pagina l={lingua as Lingua} />;
}
