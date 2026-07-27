import { useEffect } from "react";

const SEO = ({
  title = "MobDoc - AI-Powered Life-Changing App Documentation Generator | Automate Your Documentation",
  description = "Spend less time writing documentation and more time building apps. MobDoc uses AI to automatically generate and maintain documentation for your Life-Changing applications, keeping it accurate as your project evolves",
  keywords = "README generator, AI documentation, GitHub automation, automatic README, documentation tool",
  ogImage = "https://mobdoc.online/main_og.png",
  ogUrl = "https://mobdoc.online/",
  twitterHandle = "@mobdoc",
  canonical = "https://mobdoc.online/",
}) => {
  useEffect(() => {
    document.title = title;

    const updateMetaTag = (name, content, isProperty = false) => {
      const attribute = isProperty ? "property" : "name";
      let element = document.querySelector(`meta[${attribute}="${name}"]`);

      if (element) {
        element.setAttribute("content", content);
      } else {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        element.setAttribute("content", content);
        document.head.appendChild(element);
      }
    };

    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);

    updateMetaTag("og:title", title, true);
    updateMetaTag("og:description", description, true);
    updateMetaTag("og:image", ogImage, true);
    updateMetaTag("og:url", ogUrl, true);

    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:image", ogImage);
    updateMetaTag("twitter:creator", twitterHandle);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute("href", canonical);
    } else {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      canonicalLink.setAttribute("href", canonical);
      document.head.appendChild(canonicalLink);
    }
  }, [title, description, keywords, ogImage, ogUrl, twitterHandle, canonical]);

  return null;
};

export default SEO;
