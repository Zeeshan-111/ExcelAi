/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: [
      'lucide-react'
    ]
  }
};

import createMDX from '@next/mdx';

const withMDX = createMDX({
  extension: /\.mdx?$/
});

export default withMDX({
  ...nextConfig,
  pageExtensions: ['ts', 'tsx', 'md', 'mdx']
}); 