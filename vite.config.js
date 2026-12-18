import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import VueRouter from 'unplugin-vue-router/vite';
// import vuetify from 'vite-plugin-vuetify';

import { fileURLToPath, URL } from 'node:url'

import { VitePWA } from "vite-plugin-pwa";



// https://vite.dev/config/
export default defineConfig({
    base: '/muha/',
    plugins: [
        VueRouter(),
        vue(),
        VitePWA({
            registerType: "autoUpdate", // Автоматическое обновление при изменениях

            manifest: {
                name: "Тренажер «Муха» - фотографическая память, визуализация, пространственное мышление",
                short_name: "Тренажер «Муха»",
                start_url: "./#/",
                display: "standalone",
                background_color: "#ffffff",
                lang: "ru",
                scope: "./",
                description: "Тренажер для развития пространственного мышления и фотографической памяти",
                theme_color: "#ffffff",
                icons: [
                    {
                        src: "icon-192.png",
                        sizes: "192x192",
                        type: "image/png",
                    },
                    {
                        src: "icon-512-any.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "any",
                    },
                    {
                        src: "icon-512-maskable.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "maskable",
                    },
                ],
                id: "flyvisualmemory",
                dir: "ltr",
                screenshots: [
                    {
                        src: 'screenshot-1.png',
                        sizes: '750x1332',
                        type: 'image/png',
                        platform: 'narrow'
                    },
                    {
                        src: 'screenshot-2.png',
                        sizes: '750x1332',
                        type: 'image/png',
                        platform: 'narrow'
                    },
                    {
                        src: 'screenshot-3.png',
                        sizes: '750x1332',
                        type: 'image/png',
                        platform: 'narrow'
                    },
                    {
                        src: 'screenshot-4.png',
                        sizes: '750x1332',
                        type: 'image/png',
                        platform: 'narrow'
                    },
                    {
                        src: 'screenshot-5.png',
                        sizes: '750x1332',
                        type: 'image/png',
                        platform: 'narrow'
                    },
                    {
                        src: 'screenshot-6.png',
                        sizes: '750x1332',
                        type: 'image/png',
                        platform: 'narrow'
                    }
                ]
            },

            workbox: {
                globPatterns: ["**/*.{js,css,html,png,jpg,svg}"], // Кэшировать статические файлы
                runtimeCaching: [
                    {
                        urlPattern: ({ request }) => request.destination === "document",
                        handler: "NetworkFirst", // Сначала сеть, затем кэш
                        options: {
                            cacheName: "html-cache",
                            expiration: {
                                maxEntries: 10,
                                maxAgeSeconds: 24 * 60 * 60, // 1 день
                            },
                        },
                    },
                    // Кэширование изображений
                    {
                        urlPattern: ({ request }) => request.destination === "image",
                        handler: "CacheFirst", // Сначала кэш, затем сеть
                        options: {
                            cacheName: "image-cache",
                            expiration: {
                                maxEntries: 100, // Максимум 100 изображений
                                maxAgeSeconds: 7 * 24 * 60 * 60, // 7 дней
                            },
                        },
                    },
                    // Кэширование JS и CSS
                    {
                        urlPattern: ({ request }) =>
                            ["script", "style"].includes(request.destination),
                        handler: "StaleWhileRevalidate", // Быстрый доступ из кэша + обновление
                        options: {
                            cacheName: "asset-cache",
                            expiration: {
                                maxEntries: 50,
                                maxAgeSeconds: 30 * 24 * 60 * 60, // 30 дней
                            },
                        },
                    },
                ],
            },

            // devOptions: {
            //   enabled: true, // Включает работу PWA в режиме разработки
            // },
        }),
    ],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
    css: {
        preprocessorOptions: {
            scss: {},
        },
    },
    optimizeDeps: {
        // exclude: ['vuetify'],
        entries: ['./src/**/*.vue'],
    },
});
