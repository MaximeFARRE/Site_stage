import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/:locale(fr|en)/projects/suivi-patrimoine", destination: "/:locale/projects/patrimoine-app-v2", permanent: true },
      { source: "/:locale(fr|en)/projects/backtest-optimisation-portefeuille", destination: "/:locale/projects/portfolio-engine-v2", permanent: true },
      { source: "/:locale(fr|en)/projects/smallcaps-screener-fr", destination: "/:locale/projects", permanent: true },
      { source: "/:locale(fr|en)/projects/vibe-coding-reference", destination: "/:locale/projects", permanent: true },
      { source: "/:locale(fr|en)/a-propos", destination: "/:locale/about", permanent: true },
      { source: "/:locale(fr|en)/projets", destination: "/:locale/projects", permanent: true },
      { source: "/:locale(fr|en)/projets/:slug", destination: "/:locale/projects/:slug", permanent: true }
    ];
  }
};

export default withNextIntl(nextConfig);
