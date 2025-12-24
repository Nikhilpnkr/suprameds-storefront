/** @type {import('next-sitemap').IConfig} */
/* eslint-disable */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_BASE_URL || 'https://suprameds.com',
  generateRobotsTxt: true,
  exclude: [
    '/checkout', 
    '/account', 
    '/cart', 
    '/order/confirmed/*',
    '/server-sitemap.xml'
  ],
  robotsTxtOptions: {
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_BASE_URL || 'https://suprameds.com'}/server-sitemap.xml`,
    ],
  },
}
