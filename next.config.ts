import type {NextConfig} from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'via.placeholder.com',
            },
            {
                protocol: 'https',
                hostname: 'logicmojo.com',
            },
            {
                protocol: 'https',
                hostname: 'i.pinimg.com',
            },
            {
                protocol: 'https',
                hostname: 'chezasite.com',
            },
            {
                protocol: 'http',
                hostname: 'localhost'
            },
            {
                protocol: 'http',
                hostname: 'minio'
            },
            {
                protocol: 'https',
                hostname: 's3.minio.webcos.ru'
            },
            {
                protocol: 'https',
                hostname: 's3.webcos.ru'
            }


        ],
        unoptimized: true,
        domains: ['localhost, via.placeholder.com', 'logicmojo.com', 'chezasite.com', 'i.pinimg.com']
    },
    output: 'standalone'
};

export default nextConfig;
