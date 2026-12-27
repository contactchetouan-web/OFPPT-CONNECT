import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // L'ancienne page de connexion n'existe plus : les favoris mènent directement au tableau de bord.
  redirects: async () => [{ source: "/login", destination: "/dashboard", permanent: false }],
};

export default nextConfig;
