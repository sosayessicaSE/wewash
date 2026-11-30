/** @type {import('next').NextConfig} */
// This old site is retired (Nov 30 2026): every page sends visitors to the WeWash Itajaí page on the
// current site, which shows the company name, CNPJ, address, privacy policy and terms (Decreto 7.962, LGPD).
const nextConfig = {
  async redirects() {
    return [
      { source: '/', destination: 'https://www.wewashbr.com/lojas/itajai', permanent: true },
      { source: '/:path*', destination: 'https://www.wewashbr.com/lojas/itajai', permanent: true },
    ];
  },
};

export default nextConfig;
