import type {NextConfig} from "next";

const nextConfig: NextConfig = {
    /* config options here */
    allowedDevOrigins: ["http://192.168.1.35:3000"],
    turbopack: { root: __dirname },
    reactCompiler: true,
    output: "export",
    images: { unoptimized: true},
    trailingSlash: true,
};

export default nextConfig;
