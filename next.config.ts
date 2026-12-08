import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";
import { blogPosts } from "./lib/blog";

const nextConfig: NextConfig = {
  // Indexované URL na woodsteel.sk končia lomkou (všetkých 36 z crawlu).
  // Bez tohto by ich Next presmerovával na tvar bez lomky — proti vlastným
  // kanonickým adresám, ktoré lomku majú.
  trailingSlash: true,

  // No remote image patterns required — all assets are now self-hosted in /public.
  // (Previously fetched from woodsteel.sk/wp-content; downloaded for cutover safety.)

  // SEO migration: redirect old /clanky/[slug]/ URLs to new root /[slug]/
  // (prod woodsteel.sk articles live at root URL — we match that structure)
  async redirects() {
    const zClankov = blogPosts.map((p) => ({
      source: `/clanky/${p.slug}`,
      destination: `/${p.slug}`,
      permanent: true,
    }));

    // Staré adresy z crawlu, ktoré vracali 404. Zdroje píšeme bez koncovej
    // lomky — pri trailingSlash: true si Next obe verzie spáruje sám.
    const stare404 = [
      { source: "/premena-terasy-namu-zahradu", destination: "/premena-terasy-na-zimnu-zahradu/", permanent: true },
      { source: "/clanky/zimne-zahrady", destination: "/clanky/", permanent: true },
      { source: "/clanky/pergoly", destination: "/clanky/", permanent: true },
    ];

    return [...zClankov, ...stare404];
  },
};

// BotID (Vercel) — neviditeľná ochrana proti botom pre AI vizualizáciu.
// Pridáva proxy cesty pre klientsky skript; kontrola beží v API cez checkBotId().
export default withBotId(nextConfig);
