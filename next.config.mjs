/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The site used to be built twice: an older copy at the top level and the brief-applied version
  // under /changes, which is the one the client reviewed. On 30 Nov the /changes version became the site
  // and the prefix was dropped, so every review link the client already has is redirected to the page it
  // used to open. /changes itself goes to the homepage.
  //
  // 307, not 308: a permanent redirect is cached by the browser forever, and these routes may be wanted
  // again for a side-by-side review. Make them permanent at launch if the client is done with the old
  // links, not before.
  async redirects() {
    return [
      { source: "/changes", destination: "/", permanent: false },
      { source: "/changes/:path*", destination: "/:path*", permanent: false },
    ];
  },
  images: {
    remotePatterns: [new URL("https://images.unsplash.com/**")],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
