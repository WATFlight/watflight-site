/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 75 is the default. 90 is for the supplied UAV banner (a dark, finely graded 1512x256 render, used by the Home
    // and Current Project heroes), where the default quality shows banding in the sky and the terrain mesh.
    qualities: [75, 90],
  },
}

export default nextConfig
