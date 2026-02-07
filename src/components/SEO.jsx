import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image, url, type = 'website' }) => {
    const siteTitle = "Sparkz | Elite Digital Presence";
    const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
    const siteDescription = description || "Ignite your digital presence with Sparkz. We create elite personal, business, and portfolio websites.";
    const siteKeywords = keywords || "web design, portfolio, digital presence, Sparkz, websites service";
    const siteImage = image || "https://sparkzdigital.tech/og-image.jpg";
    const siteUrl = url ? `https://sparkzdigital.tech${url}` : "https://sparkzdigital.tech/";

    return (
        <Helmet>
            {/* Standard metadata tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={siteDescription} />
            <meta name="keywords" content={siteKeywords} />

            {/* Open Graph tags */}
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={siteDescription} />
            <meta property="og:image" content={siteImage} />
            <meta property="og:url" content={siteUrl} />
            <meta property="og:type" content={type} />

            {/* Twitter Card tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={siteDescription} />
            <meta name="twitter:image" content={siteImage} />

            {/* Canonical URL */}
            <link rel="canonical" href={siteUrl} />
        </Helmet>
    );
};

export default SEO;
