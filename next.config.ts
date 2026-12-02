import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/:locale(fr|en)/a-propos", destination: "/:locale/about", permanent: true },
      { source: "/:locale(fr|en)/projets", destination: "/:locale/projects", permanent: true },
      { source: "/:locale(fr|en)/projets/:slug", destination: "/:locale/projects/:slug", permanent: true }
    ];
  }
};

export default withNextIntl(nextConfig);
