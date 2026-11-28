type Redirect = {
  source: string;
  destination: string;
  permanent: true;
};

const permanent = (source: string, destination: string): Redirect => ({
  source,
  destination,
  permanent: true,
});

export const redirectMap: Redirect[] = [
  permanent("/hello-world", "/top-tips-to-select-the-perfect-marriage-garden/"),
  permanent("/venues", "/services/"),
  permanent("/events", "/weddings-events/"),
  permanent("/event/:slug", "/weddings-events/"),
  permanent("/typography", "/"),
  permanent("/sample-page", "/"),
  permanent("/test", "/"),
  permanent("/home-2", "/"),
  permanent("/header-1", "/"),
  permanent("/privacy-policy-2", "/privacy-policy/"),
  permanent("/terms-and-conditions", "/terms-of-use/"),
  permanent("/index.php/terms-of-use", "/terms-of-use/"),
  permanent("/index.php/:path*", "/:path*/"),
  permanent("/Social Events", "/social-events/"),
  permanent("/Social Events/", "/social-events/"),
  permanent("/Corporate Seminars", "/corporate-events/"),
  permanent("/Corporate Seminars/", "/corporate-events/"),
  permanent("/Wedding Events", "/weddings/"),
  permanent("/Wedding Events/", "/weddings/"),
  permanent("/Birthday Parties", "/birthday-parties/"),
  permanent("/Birthday Parties/", "/birthday-parties/"),
  permanent("/gallery", "/gallery1/"),
  permanent("/gallery-groups/wedding-events", "/gallery1/?filter=weddings"),
  permanent("/gallery-groups/rooms", "/gallery1/?filter=rooms"),
  permanent("/gallery-groups/venue", "/gallery1/?filter=venues"),
  permanent("/gallery-groups/birthday-parties", "/gallery1/?filter=weddings"),
  permanent("/category/wedding-events", "/blog/"),
  permanent("/category/uncategorized", "/blog/"),
];
