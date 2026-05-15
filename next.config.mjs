/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_API_GOOGLE_KEY: process.env.NEXT_PUBLIC_API_GOOGLE_KEY,
  },
  images: {
    domains: [
      "crm2024.blob.core.windows.net",
      "nagarjunacrm.blob.core.windows.net",
      "nagarjunacrmsa.blob.core.windows.net",
      "nagarjunacrm2025.blob.core.windows.net",
      "nagarjunacrmsa2025.blob.core.windows.net",
    ],
  },
};

export default nextConfig;
