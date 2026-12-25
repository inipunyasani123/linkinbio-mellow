/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gambar statis, tanpa Image Optimization Vercel (kuota tim habis Okt 2026 → URL /_next/image dibalas 402).
  // Varian WebP ada di public/_img/ dan dipetakan image-loader.js lewat image-manifest.json.
  // Setiap menambah/mengganti gambar di public/, jalankan ulang: node scripts/static-images.mjs .
  images: {
    loader: 'custom',
    loaderFile: './image-loader.js',
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  // Foto ini sudah diganti, tetapi Google masih mencari berkas lamanya: arahkan ke foto penggantinya.
  async redirects() {
    return [
      { source: '/_img/images/mella.0301ec5d-:lebar.webp', destination: '/_img/images/mella.160672a1-:lebar.webp', permanent: true },
    ];
  },
  async headers() {
    return [
      { source: '/_img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
};

export default nextConfig;
