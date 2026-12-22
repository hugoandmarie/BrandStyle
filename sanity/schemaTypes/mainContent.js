import {
    defineType,
    defineField,
    defineArrayMember
} from "sanity";

export const mainContent = defineType({
    name: "mainContent",
    title: "Main Website Content",
    type: "document",

    description:
        "Manage the primary editable content shown across the website.",

    groups: [
        {
            name: "hero",
            title: "Hero",
            default: true,
        },
        {
            name: "services",
            title: "Services",
        },
        {
            name: "clients",
            title: "Select Clients",
        },
        {
            name: "podcast",
            title: "Podcast",
        },
        {
            name: "visibility",
            title: "Visibility Advantage",
        },
        {
            name: "contact",
            title: "Contact",
        },
        {
            name: "footer",
            title: "Footer",
        },
    ],

    fields: [
        // HERO
        defineField({
            name: "heroText",
            title: "Main Heading",
            type: "string",
            group: "hero",
            description:
                "The large heading displayed in the main hero section.",
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "orgDesc",
            title: "Introductory Description",
            type: "text",
            rows: 4,
            group: "hero",
            description:
                "Short description displayed beneath the main heading.",
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "learnMoreLink1",
            title: "Learn More Link",
            type: "object",
            group: "hero",
            fields: [
                defineField({
                    name: "text",
                    title: "Link Text",
                    type: "string",
                    validation: (Rule) => Rule.required(),
                }),
                defineField({
                    name: "url",
                    title: "Link URL",
                    type: "string",
                    description:
                        'Use a relative path for internal links (e.g. "/about") or a full URL for external links (e.g. "https://google.com").',
                    validation: (Rule) =>
                        Rule.custom((value) => {
                            if (!value) return true;

                            const isInternal = value.startsWith("/");
                            const isExternal =
                                value.startsWith("https://") ||
                                value.startsWith("http://");

                            return (
                                isInternal ||
                                isExternal ||
                                'Link must start with "/" or "http://"/"https://".'
                            );
                        }),
                }),
            ],
        }),

        // SERVICES
        defineField({
            name: "servicesSubtitle",
            title: "Services Subtitle",
            type: "string",
            group: "services",
            description:
                "Subtitle for Services section on main page.",
        }),

        defineField({
            name: "servicesImages",
            title: "Service Cards",
            type: "array",
            group: "services",
            description:
                "Add, remove, or reorder the services displayed on the website.",

            validation: (Rule) => Rule.min(1),

            of: [
                defineArrayMember({
                    name: "serviceItem",
                    title: "Service",
                    type: "object",

                    fields: [
                        defineField({
                            name: "image",
                            title: "Image",
                            type: "image",
                            options: {
                                hotspot: true,
                            },
                            description:
                                "Image displayed with this service.",
                            validation: (Rule) => Rule.required(),
                        }),

                        defineField({
                            name: "text",
                            title: "Service Name",
                            type: "string",
                            description:
                                'For example: "Brand Positioning".',
                            validation: (Rule) => Rule.required(),
                        }),
                    ],

                    preview: {
                        select: {
                            title: "text",
                            media: "image",
                        },
                    },
                }),
            ],
        }),

        defineField({
            name: "learnMoreLink2",
            title: "Learn More Link",
            type: "object",
            group: "services",
            fields: [
                defineField({
                    name: "text",
                    title: "Link Text",
                    type: "string",
                    validation: (Rule) => Rule.required(),
                }),
                defineField({
                    name: "url",
                    title: "Link URL",
                    type: "string",
                    description:
                        'Use a relative path for internal links (e.g. "/about") or a full URL for external links (e.g. "https://google.com").',
                    validation: (Rule) =>
                        Rule.custom((value) => {
                            if (!value) return true;

                            const isInternal = value.startsWith("/");
                            const isExternal =
                                value.startsWith("https://") ||
                                value.startsWith("http://");

                            return (
                                isInternal ||
                                isExternal ||
                                'Link must start with "/" or "http://"/"https://".'
                            );
                        }),
                }),
            ],
        }),

        defineField({
            name: "founderStatement",
            title: "Founder Statement",
            type: "array",
            group: "services",

            of: [
                defineArrayMember({
                    type: "object",
                    name: "textSegment",
                    title: "Text",

                    fields: [
                        defineField({
                            name: "text",
                            title: "Text",
                            type: "string",
                        }),
                    ],

                    preview: {
                        select: {
                            title: "text",
                        },
                    },
                }),

                defineArrayMember({
                    type: "image",
                    name: "inlineImage",
                    title: "Image",
                }),
            ],
        }),

        defineField({
            name: "learnMoreLink3",
            title: "Learn More Link",
            type: "object",
            group: "services",
            fields: [
                defineField({
                    name: "text",
                    title: "Link Text",
                    type: "string",
                    validation: (Rule) => Rule.required(),
                }),
                defineField({
                    name: "url",
                    title: "Link URL",
                    type: "string",
                    description:
                        'Use a relative path for internal links (e.g. "/about") or a full URL for external links (e.g. "https://google.com").',
                    validation: (Rule) =>
                        Rule.custom((value) => {
                            if (!value) return true;

                            const isInternal = value.startsWith("/");
                            const isExternal =
                                value.startsWith("https://") ||
                                value.startsWith("http://");

                            return (
                                isInternal ||
                                isExternal ||
                                'Link must start with "/" or "http://"/"https://".'
                            );
                        }),
                }),
            ],
        }),

        // SELECT CLIENTS
        defineField({
            name: "clientsSubtitle",
            title: "Select Clients Subtitle",
            type: "string",
            group: "clients",
            description:
                "Subtitle for Select Client  section on main page.",
        }),

        defineField({
            name: "clientsLogos",
            title: "Select Clients Logos",
            type: "array",
            group: "clients",
            description: "Upload client logos to feature.",

            of: [
                defineArrayMember({
                    name: "clientLogo",
                    title: "Client Logo",
                    type: "object",

                    fields: [
                        defineField({
                            name: "image",
                            title: "Logo",
                            type: "image",
                            validation: (Rule) => Rule.required(),
                        }),

                        defineField({
                            name: "text",
                            title: "Client Title",
                            type: "string",
                            description: "Enter client name.",
                        }),

                        defineField({
                            name: "url",
                            title: "External Link",
                            type: "string",
                            description:
                                'Enter a full external URL, e.g. "https://example.com".',
                            validation: (Rule) =>
                                Rule.custom((value) => {
                                    if (!value) return true;

                                    return (
                                        value.startsWith("https://") ||
                                        value.startsWith("http://") ||
                                        'URL must start with "https://" or "http://".'
                                    );
                                }),
                        }),
                    ],

                    preview: {
                        select: {
                            title: "text",
                            subtitle: "url",
                            media: "image",
                        },
                    },
                }),
            ],
        }),

        defineField({
            name: "viewAllClientsLink",
            title: "View All Clients Link",
            type: "object",
            group: "clients",
            fields: [
                defineField({
                    name: "text",
                    title: "Link Text",
                    type: "string",
                    validation: (Rule) => Rule.required(),
                }),
                defineField({
                    name: "url",
                    title: "Link URL",
                    type: "string",
                    description:
                        'Use a relative path for internal links (e.g. "/about") or a full URL for external links (e.g. "https://google.com").',
                    validation: (Rule) =>
                        Rule.custom((value) => {
                            if (!value) return true;

                            const isInternal = value.startsWith("/");
                            const isExternal =
                                value.startsWith("https://") ||
                                value.startsWith("http://");

                            return (
                                isInternal ||
                                isExternal ||
                                'Link must start with "/" or "http://"/"https://".'
                            );
                        }),
                }),
            ],
        }),

        // PODCAST
        defineField({
            name: "podcastImage",
            title: "Podcast Thumbnail",
            type: "image",
            group: "podcast",
            description:
                "Thumbnail shown in the podcast card.",
            options: {
                hotspot: true,
            },
        }),

        defineField({
            name: "podcastTitle",
            title: "Podcast Title",
            type: "string",
            group: "podcast",
            description:
                "Title in podcast card.",
        }),

        defineField({
            name: "podcastSubtitle",
            title: "Podcast Subtitle",
            type: "string",
            group: "podcast",
            description:
                "Subtitle in podcast card.",
        }),

        defineField({
            name: "podcastRating",
            title: "Podcast Rating",
            type: "string",
            group: "podcast",
            description:
                "Rating text in podcast card.",
        }),

        defineField({
            name: "podcastTag1",
            title: "Podcast Tag 1",
            type: "string",
            group: "podcast",
            description:
                "Tag 1 in podcast card.",
        }),

        defineField({
            name: "podcastTag2",
            title: "Podcast Tag 2",
            type: "string",
            group: "podcast",
            description:
                "Tag 2 in podcast card.",
        }),

        defineField({
            name: "podcastDesc1",
            title: "Podcast Intro",
            type: "text",
            rows: 5,
            group: "podcast",
            description:
                "Introductory text for the podcast section.",
        }),

        defineField({
            name: "iconLinks",
            title: "Icon Links",
            type: "array",
            group: "podcast",
            of: [
                defineArrayMember({
                    name: "iconLink",
                    title: "Icon Link",
                    type: "object",

                    fields: [
                        defineField({
                            name: "icon",
                            title: "Icon",
                            type: "image",
                            options: {
                                hotspot: true,
                            },
                            validation: (Rule) => Rule.required(),
                        }),

                        defineField({
                            name: "url",
                            title: "URL",
                            type: "string",
                            description:
                                'Use a relative path for internal links (e.g. "/about") or a full URL for external links (e.g. "https://google.com").',
                            validation: (Rule) =>
                                Rule.custom((value) => {
                                    if (!value) return true;

                                    const isInternal = value.startsWith("/");
                                    const isExternal =
                                        value.startsWith("https://") ||
                                        value.startsWith("http://");

                                    return (
                                        isInternal ||
                                        isExternal ||
                                        'Link must start with "/" or "http://"/"https://".'
                                    );
                                }),
                        }),

                        defineField({
                            name: "alt",
                            title: "Alt Text",
                            type: "string",
                            description:
                                "Describe the icon/link for accessibility.",
                        }),
                    ],

                    preview: {
                        select: {
                            title: "alt",
                            media: "icon",
                            url: "url",
                        },

                        prepare({ title, media, url }) {
                            return {
                                title: title || "Icon Link",
                                subtitle: url || "",
                                media,
                            };
                        },
                    },
                }),
            ],
        }),

        defineField({
            name: "textLinks",
            title: "Text Links",
            type: "array",
            group: "podcast",
            description:
                "Links that appear under the podcast description text.",
            of: [
                defineArrayMember({
                    name: "textLink",
                    title: "Text Link",
                    type: "object",

                    fields: [
                        defineField({
                            name: "text",
                            title: "Link Text",
                            type: "string",
                            validation: (Rule) => Rule.required(),
                        }),

                        defineField({
                            name: "url",
                            title: "URL",
                            type: "string",
                            description:
                                'Use a relative path for internal links (e.g. "/about") or a full URL for external links (e.g. "https://google.com").',
                            validation: (Rule) =>
                                Rule.custom((value) => {
                                    if (!value) return true;

                                    const isInternal = value.startsWith("/");
                                    const isExternal =
                                        value.startsWith("https://") ||
                                        value.startsWith("http://");

                                    return (
                                        isInternal ||
                                        isExternal ||
                                        'Link must start with "/" or "http://"/"https://".'
                                    );
                                }),
                        }),

                        defineField({
                            name: "alt",
                            title: "Alt Text",
                            type: "string",
                            description:
                                "Describe the icon/link for accessibility.",
                        }),
                    ],

                    preview: {
                        select: {
                            title: "alt",
                            url: "url",
                        },

                        prepare({ title, media, url }) {
                            return {
                                title: title || "Text Link",
                                subtitle: url || "",
                                media,
                            };
                        },
                    },
                }),
            ],
        }),

        // VISIBILITY ADVANTAGE
        defineField({
            name: "visibilityAdvDesc",
            title: "Section Description",
            type: "text",
            rows: 5,
            group: "visibility",
            description:
                "Main description displayed in the Visibility Advantage section.",
        }),

        defineField({
            name: "visibilityAdvImages",
            title: "Visibility Advantage Cards",
            type: "array",
            group: "visibility",
            description:
                "Add, remove, or reorder the cards shown in this section.",

            of: [
                defineArrayMember({
                    name: "visibilityAdvantageItem",
                    title: "Visibility Advantage Card",
                    type: "object",

                    fields: [
                        defineField({
                            name: "image",
                            title: "Image",
                            type: "image",
                            options: {
                                hotspot: true,
                            },
                            validation: (Rule) => Rule.required(),
                        }),

                        defineField({
                            name: "text",
                            title: "Card Title",
                            type: "string",
                            description:
                                'For example: "Authority" or "Clarity".',
                            // validation: (Rule) => Rule.required(),
                        }),
                    ],

                    preview: {
                        select: {
                            title: "text",
                            media: "image",
                        },
                    },
                }),
            ],
        }),

        defineField({
            name: "learnMoreLink4",
            title: "Learn More Link",
            type: "object",
            group: "visibility",
            fields: [
                defineField({
                    name: "text",
                    title: "Link Text",
                    type: "string",
                    validation: (Rule) => Rule.required(),
                }),
                defineField({
                    name: "url",
                    title: "Link URL",
                    type: "string",
                    description:
                        'Use a relative path for internal links (e.g. "/about") or a full URL for external links (e.g. "https://google.com").',
                    validation: (Rule) =>
                        Rule.custom((value) => {
                            if (!value) return true;

                            const isInternal = value.startsWith("/");
                            const isExternal =
                                value.startsWith("https://") ||
                                value.startsWith("http://");

                            return (
                                isInternal ||
                                isExternal ||
                                'Link must start with "/" or "http://"/"https://".'
                            );
                        }),
                }),
            ],
        }),

        defineField({
            name: "purchaseLink",
            title: "Purchase Link",
            type: "object",
            group: "visibility",
            fields: [
                defineField({
                    name: "text",
                    title: "Link Text",
                    type: "string",
                    validation: (Rule) => Rule.required(),
                }),
                defineField({
                    name: "url",
                    title: "Link URL",
                    type: "string",
                    description:
                        'Use a relative path for internal links (e.g. "/about") or a full URL for external links (e.g. "https://google.com").',
                    validation: (Rule) =>
                        Rule.custom((value) => {
                            if (!value) return true;

                            const isInternal = value.startsWith("/");
                            const isExternal =
                                value.startsWith("https://") ||
                                value.startsWith("http://");

                            return (
                                isInternal ||
                                isExternal ||
                                'Link must start with "/" or "http://"/"https://".'
                            );
                        }),
                }),
            ],
        }),

        // CONTACT
        defineField({
            name: "contactText",
            title: "Contact Message",
            type: "text",
            rows: 3,
            group: "contact",
            description:
                "Call-to-action text displayed in the contact section.",
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "contactLink",
            title: "Contact Link",
            type: "object",
            group: "contact",
            fields: [
                defineField({
                    name: "text",
                    title: "Link Text",
                    type: "string",
                    validation: (Rule) => Rule.required(),
                }),
                defineField({
                    name: "url",
                    title: "Link URL",
                    type: "string",
                    description:
                        'Use a relative path for internal links (e.g. "/about") or a full URL for external links (e.g. "https://google.com").',
                    validation: (Rule) =>
                        Rule.custom((value) => {
                            if (!value) return true;

                            const isInternal = value.startsWith("/");
                            const isExternal =
                                value.startsWith("https://") ||
                                value.startsWith("http://");

                            return (
                                isInternal ||
                                isExternal ||
                                'Link must start with "/" or "http://"/"https://".'
                            );
                        }),
                }),
            ],
        }),
    ],

    preview: {
        prepare() {
            return {
                title: "Main Website Content",
                subtitle: "Edit content displayed on homepage",
            };
        },
    },
});