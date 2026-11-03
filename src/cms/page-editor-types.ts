// Fixed public template contracts; editable values come only from Payload.
export type PageEditorContent = {
  "banquets": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "hero": {
      "image": string;
      "title": string;
    };
    "introduction": {
      "title": string;
      "description": (string)[];
      "sectionTitle": string;
    };
    "venues": ({
      "venueKey": string;
      "imageKey": string;
      "details": ({
        "label": string;
        "value": string;
      })[];
      "eyebrow": string;
      "link": {
        "href": string;
        "label": string;
      };
    })[];
    "contact": {
      "overline": string;
      "title": string;
      "copy": string;
      "contactLabel": string;
      "expertLabel": string;
      "imageAlt": string;
      "phone": string;
      "href": string;
    };
  };
  "home": {
    "hero": {
      "slides": ({
        "description": string;
        "image": string;
        "title": string;
      })[];
      "pauseSlideshow": string;
      "playSlideshow": string;
    };
    "introduction": {
      "search": {
        "ariaLabel": string;
        "locationLabel": string;
        "allLocations": string;
        "stayLengthLabel": string;
        "allStayLengths": string;
        "stayLengthLabels": {
          "1-day": string;
          "one-month": string;
          "one-month-2": string;
          "10-days": string;
          "2-3-days": string;
          "4-5-days": string;
        };
        "submit": string;
        "checkInLabel": string;
        "checkOutLabel": string;
      };
      "aboutImageAlt": string;
      "title": string;
      "description": string;
      "moreAboutUs": string;
      "statisticsAriaLabel": string;
      "statistics": ({
        "label": string;
        "value": number;
      })[];
      "valueSuffix": string;
      "image": string;
    };
    "stayOverview": {
      "business": {
        "imageAlt": string;
        "overline": string;
        "title": string;
        "introduction": string;
        "facilitySegments": ({
          "text": string;
          "emphasis": boolean;
        })[];
        "experience": string;
        "closing": string;
        "linkLabel": string;
        "image": string;
      };
      "apartments": {
        "imageAlt": string;
        "title": string;
        "paragraphs": (string)[];
        "linkLabel": string;
        "image": string;
      };
    };
    "stayFeatures": {
      "overline": string;
      "title": string;
      "items": ({
        "description": string;
        "icon": string;
        "title": string;
      })[];
    };
    "properties": {
      "carouselLabel": string;
      "viewMore": string;
      "pauseCarousel": string;
      "playCarousel": string;
      "hotels": {
        "description": string;
        "overline": string;
        "title": string;
        "previous": string;
        "next": string;
      };
      "apartments": {
        "description": string;
        "overline": string;
        "title": string;
        "previous": string;
        "next": string;
      };
    };
    "hospitalityServices": {
      "overline": string;
      "title": string;
      "description": string;
      "items": ({
        "description": string;
        "href": string;
        "icon": string;
        "title": string;
      })[];
      "viewMore": string;
    };
    "faqs": {
      "overline": string;
      "title": string;
      "groups": ({
        "title": string;
        "items": ({
          "answer": string;
          "question": string;
        })[];
      })[];
      "viewMore": string;
    };
    "blog": {
      "overline": string;
      "title": string;
      "ariaLabel": string;
      "readMore": string;
      "viewMore": string;
    };
    "contact": {
      "overline": string;
      "title": string;
      "description": string;
      "imageAlt": string;
      "contactLabel": string;
      "expertLabel": string;
    };
  };
  "property-search": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "title": string;
    "redesign": {
      "search": {
        "ariaLabel": string;
        "locationLabel": string;
        "allLocations": string;
        "stayLengthLabel": string;
        "allStayLengths": string;
        "submit": string;
      };
      "filterAriaLabel": string;
      "allStays": string;
      "hotels": string;
      "serviceApartments": string;
      "resultCountSuffix": string;
      "hotelLabel": string;
      "serviceApartmentLabel": string;
      "viewProperty": string;
      "emptyTitle": string;
      "clearFilters": string;
    };
    "noResults": {
      "title": string;
      "description": string;
      "viewAll": string;
    };
  };
  "news-page": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "title": string;
    "hero": {
      "image": string;
    };
  };
  "venue-capacity": {
    "title": string;
    "caption": string;
    "hotelVenueLabel": string;
    "columns": {
      "area": string;
      "cluster": string;
      "theatre": string;
      "classroom": string;
      "boardroom": string;
      "uShape": string;
      "floating": string;
    };
    "redesign": {
      "title": string;
      "hotelVenueLabel": string;
      "area": string;
    };
    "rows": ({
      "area": number;
      "boardroom": number;
      "classroom": number;
      "cluster": number;
      "floating": number;
      "location": string;
      "spacerAfter": boolean;
      "theatre": number;
      "uShape": number;
      "venue": string;
      "venueKey": string;
    } | {
      "area": null;
      "boardroom": number;
      "classroom": number;
      "cluster": number;
      "floating": null;
      "location": string;
      "spacerAfter": boolean;
      "theatre": number;
      "uShape": number;
      "venue": string;
      "venueKey": string;
    } | {
      "area": null;
      "boardroom": null;
      "classroom": null;
      "cluster": null;
      "floating": null;
      "location": string;
      "spacerAfter": boolean;
      "theatre": number;
      "uShape": null;
      "venue": string;
      "venueKey": string;
    } | {
      "area": number;
      "boardroom": null;
      "classroom": number;
      "cluster": number;
      "floating": number;
      "location": string;
      "spacerAfter": boolean;
      "theatre": number;
      "uShape": null;
      "venue": string;
      "venueKey": string;
    } | {
      "area": null;
      "boardroom": null;
      "classroom": null;
      "cluster": number;
      "floating": number;
      "location": string;
      "spacerAfter": boolean;
      "theatre": number;
      "uShape": null;
      "venue": string;
      "venueKey": string;
    } | {
      "area": number;
      "boardroom": number;
      "classroom": null;
      "cluster": null;
      "floating": null;
      "location": string;
      "spacerAfter": boolean;
      "theatre": null;
      "uShape": null;
      "venue": string;
      "venueKey": string;
    } | {
      "area": number;
      "boardroom": number;
      "classroom": null;
      "cluster": number;
      "floating": number;
      "location": string;
      "spacerAfter": boolean;
      "theatre": number;
      "uShape": number;
      "venue": string;
      "venueKey": string;
    } | {
      "venueKey": string;
      "venue": string;
      "location": string;
      "area": number;
      "floating": number;
      "cluster": null;
      "theatre": null;
      "classroom": null;
      "boardroom": null;
      "uShape": null;
      "spacerAfter": boolean;
    })[];
  };
  "contact": {
    "metadata": {
      "title": string;
    };
    "hero": {
      "title": string;
      "description": string;
      "phone": string;
      "phoneDisplay": string;
      "email": string;
    };
    "directories": {
      "serviceApartments": {
        "title": string;
        "subtitle": string;
        "items": ({
          "image": string;
          "label": string;
          "contactName": string;
          "phone": string;
        })[];
      };
      "hotels": {
        "title": string;
        "subtitle": string;
        "noteLabel": string;
        "phone": string;
        "phoneDisplay": string;
        "items": ({
          "image": string;
          "label": string;
          "href": string;
        })[];
      };
      "events": {
        "title": string;
        "subtitle": string;
        "noteLabel": string;
        "phones": ({
          "phone": string;
          "phoneDisplay": string;
        })[];
        "items": ({
          "image": string;
          "label": string;
          "href": string;
        })[];
      };
    };
    "office": {
      "ariaLabel": string;
      "image": string;
      "imageAlt": string;
      "brandName": string;
      "email": string;
      "addressLines": (string)[];
      "phone": string;
      "phoneDisplay": string;
    };
    "contact": {
      "overline": string;
      "title": string;
      "description": string;
      "contactLabel": string;
      "expertLabel": string;
      "imageAlt": string;
    };
    "sharedImages": {
      "background": string;
      "courtyard": string;
    };
  };
  "managed-housing": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "hero": {
      "title": string;
      "image": string;
    };
    "lead": {
      "label": string;
      "title": string;
      "heading": string;
      "paragraphs": (string)[];
    };
    "features": {
      "customized": {
        "image": string;
        "imageAlt": string;
        "overline": string;
        "title": string;
        "paragraphs": (string)[];
      };
      "duration": {
        "image": string;
        "imageAlt": string;
        "overline": string;
        "title": string;
        "paragraphs": (string)[];
      };
    };
    "contact": {
      "overline": string;
      "title": string;
      "description": string;
      "imageAlt": string;
      "contactLabel": string;
      "expertLabel": string;
    };
    "redesign": {
      "hero": {
        "title": string;
        "description": string;
        "image": string;
        "imageAlt": string;
        "enquiryLabel": string;
      };
      "services": {
        "title": string;
        "items": (string)[];
        "note": string;
        "managementPrefix": string;
        "managementLabel": string;
        "managementSuffix": string;
        "japanesePrefix": string;
        "japaneseLabel": string;
        "japaneseSuffix": string;
      };
      "process": {
        "title": string;
        "steps": ({
          "title": string;
          "description": string;
        })[];
      };
      "contact": {
        "title": string;
        "description": string;
      };
      "form": {
        "ariaLabel": string;
        "companyLabel": string;
        "nameLabel": string;
        "emailLabel": string;
        "emailPlaceholder": string;
        "phoneLabel": string;
        "phonePlaceholder": string;
        "cityLabel": string;
        "cityPlaceholder": string;
        "cities": ({
          "id": string;
          "label": string;
        })[];
        "areaLabel": string;
        "areaPlaceholder": string;
        "startLabel": string;
        "durationLabel": string;
        "durationPlaceholder": string;
        "durations": ({
          "id": string;
          "label": string;
        })[];
        "residentsLabel": string;
        "unitsLabel": string;
        "messageLabel": string;
        "messagePlaceholder": string;
        "submitLabel": string;
        "status": string;
      };
      "mobile": {
        "ariaLabel": string;
        "enquiryLabel": string;
        "callLabel": string;
      };
    };
  };
  "hospitality-services": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "hero": {
      "title": string;
      "image": string;
    };
    "services": {
      "overline": string;
      "title": string;
      "items": ({
        "description": string;
        "icon": string;
        "title": string;
      })[];
    };
    "assets": {
      "title": string;
      "maintenance": {
        "image": string;
        "imageAlt": string;
        "title": string;
        "points": (string)[];
      };
      "tenancy": {
        "image": string;
        "imageAlt": string;
        "title": string;
        "points": (string)[];
      };
      "tailored": {
        "image": string;
        "imageAlt": string;
        "title": string;
        "points": (string)[];
      };
    };
    "contacts": {
      "overline": string;
      "title": string;
      "projects": {
        "description": string;
        "href": string;
        "name": string;
        "phone": string;
        "title": string;
      };
      "facilities": {
        "description": string;
        "href": string;
        "name": string;
        "phone": string;
        "title": string;
      };
      "digital": {
        "description": string;
        "email": string;
        "href": string;
        "title": string;
      };
    };
    "contact": {
      "overline": string;
      "title": string;
      "description": string;
      "imageAlt": string;
      "contactLabel": string;
      "expertLabel": string;
    };
  };
  "gallery": {
    "gallery": {
      "title": string;
      "categoriesLabel": string;
      "categories": {
        "hotels": string;
        "apartments": string;
      };
      "panelLabel": string;
      "imageLabel": string;
      "openImageLabel": string;
      "genericImageLabel": string;
      "closeImageLabel": string;
      "previousImageLabel": string;
      "nextImageLabel": string;
      "imageCountLabel": string;
    };
  };
  "restaurants-banquet": {
    "metadata": {
      "title": string;
    };
    "hero": {
      "image": string;
      "title": string;
    };
    "redesign": {
      "title": string;
      "requestProposal": string;
      "seeCapacities": string;
      "eventTypesTitle": string;
      "description": string;
      "contactTitle": string;
      "eventDescriptions": (string)[];
      "gallery": ({
        "alt": string;
        "image": string;
      })[];
      "eventTitles": (string)[];
      "contactDescription": string;
    };
    "story": {
      "overline": string;
      "title": string;
      "description": (string)[];
      "url": string;
    };
    "primeLocations": {
      "title": string;
      "cards": ({
        "alt": string;
        "href": string;
        "image": string;
        "title": string;
      })[];
    };
    "eventTypes": ({
      "alt": string;
      "description": (string)[];
      "eyebrow": string;
      "image": string;
      "link": {
        "href": string;
        "label": string;
      };
      "title": string;
    })[];
    "testimonials": {
      "overline": string;
      "title": string;
      "previousLabel": string;
      "nextLabel": string;
      "items": ({
        "name": string;
        "quote": string;
      })[];
    };
    "venueLocations": ({
      "alt": string;
      "description": (string)[];
      "eyebrow": string;
      "image": string;
      "link": {
        "href": string;
        "label": string;
      };
      "title": string;
    })[];
    "contact": {
      "overline": string;
      "title": string;
      "copy": string;
      "contactLabel": string;
      "expertLabel": string;
      "imageAlt": string;
      "phone": string;
      "href": string;
    };
  };
  "property-listings": {
    "cities": {
      "Ahmedabad": string;
      "Chennai": string;
      "Delhi": string;
      "Gurugram": string;
      "Mumbai": string;
      "Noida": string;
      "Pune": string;
    };
    "hotels": {
      "metadata": {
        "title": string;
        "description": string;
      };
      "title": string;
      "cityPrompt": string;
      "filterPlaceholder": string;
      "cityMetadata": {
        "Delhi": {
          "title": string;
          "description": string;
        };
        "Gurugram": {
          "title": string;
          "description": string;
        };
        "Noida": {
          "title": string;
          "description": string;
        };
        "Pune": {
          "title": string;
          "description": string;
        };
      };
      "upcomingTitle": string;
    };
    "serviceApartments": {
      "metadata": {
        "title": string;
        "description": string;
      };
      "title": string;
      "cityPrompt": string;
      "filterPlaceholder": string;
      "cityMetadata": {
        "Ahmedabad": {
          "title": string;
        };
        "Chennai": {
          "title": string;
        };
        "Delhi": {
          "title": string;
          "description": string;
        };
        "Gurugram": {
          "title": string;
          "description": string;
        };
        "Mumbai": {
          "title": string;
        };
      };
    };
  };
  "event-locations": {
    "exploreLabel": string;
    "contact": {
      "overline": string;
      "title": string;
      "copy": string;
      "contactLabel": string;
      "expertLabel": string;
      "imageAlt": string;
      "phone": string;
      "href": string;
    };
    "locations": {
      "gurugram": {
        "metadata": {
          "title": string;
          "description": string;
        };
        "description": string;
        "eyebrow": string;
        "image": string;
        "heroTitle": string;
        "title": string;
        "groups": ({
          "href": string;
          "featuredCard": {
            "venueKey": string;
            "imageKey": string;
          };
          "supportingCards": ({
            "venueKey": string;
            "imageKey": string;
          })[];
          "title": string;
        } | {
          "href": string;
          "featuredCard": {
            "image": string;
            "title": string;
          };
          "supportingCards": ({
            "venueKey": string;
            "imageKey": string;
          })[];
          "title": string;
        } | {
          "href": string;
          "featuredCard": {
            "venueKey": string;
            "imageKey": string;
          };
          "supportingCards": ({
            "image": string;
            "title": string;
          })[];
          "title": string;
        } | {
          "href": string;
          "featuredCard": {
            "image": string;
            "title": string;
          };
          "supportingCards": ({
            "venueKey": string;
            "imageKey": string;
            "image"?: never;
            "title"?: never;
          } | {
            "image": string;
            "title": string;
            "venueKey"?: never;
            "imageKey"?: never;
          })[];
          "title": string;
        })[];
      };
      "newDelhi": {
        "metadata": {
          "title": string;
        };
        "description": string;
        "eyebrow": string;
        "image": string;
        "heroTitle": string;
        "title": string;
        "groups": ({
          "href": string;
          "featuredCard": {
            "image": string;
            "title": string;
          };
          "supportingCards": ({
            "venueKey": string;
            "imageKey": string;
            "image"?: never;
            "title"?: never;
          } | {
            "image": string;
            "title": string;
            "venueKey"?: never;
            "imageKey"?: never;
          })[];
          "title": string;
        })[];
      };
      "pune": {
        "metadata": {
          "title": string;
        };
        "description": string;
        "eyebrow": string;
        "image": string;
        "heroTitle": string;
        "title": string;
        "groups": ({
          "href": string;
          "featuredCard": {
            "venueKey": string;
            "imageKey": string;
          };
          "supportingCards": ({
            "image": string;
            "title": string;
          })[];
        })[];
      };
    };
  };
  "blog-page": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "title": string;
    "redesign": {
      "title": string;
      "description": string;
      "categoryLabel": string;
      "morePostsLabel": string;
      "previousPostsLabel": string;
    };
  };
  "about": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "hero": {
      "title": string;
      "image": string;
    };
    "introduction": {
      "overline": string;
      "title": string;
      "imageAlt": string;
      "label": string;
      "brandName": string;
      "paragraphs": (string)[];
      "statisticsAriaLabel": string;
      "statistics": ({
        "label": string;
        "value": number;
      })[];
      "valueSuffix": string;
      "image": string;
    };
    "offerings": {
      "title": string;
      "items": ({
        "description": string;
        "icon": string;
        "points": (string)[];
        "title": string;
      })[];
    };
    "promise": {
      "title": string;
      "hotels": {
        "title": string;
        "imageAlt": string;
        "paragraphs": (string)[];
        "image": string;
      };
      "apartments": {
        "title": string;
        "lead": string;
        "paragraphs": (string)[];
        "points": (string)[];
        "closing": string;
        "bookNow": string;
        "imageAlt": string;
        "image": string;
      };
    };
    "values": {
      "title": string;
      "items": ({
        "description": string;
        "icon": string;
        "title": string;
      })[];
    };
    "directors": {
      "title": string;
      "knowMore": string;
      "closeProfile": string;
      "linkedinLabel": string;
    };
    "team": {
      "title": string;
      "linkedinLabel": string;
    };
    "redesign": {
      "storyTitle": string;
      "beginningLabel": string;
      "todayLabel": string;
      "exploreAllStays": string;
      "historyImageAlt": string;
      "beginning": (string)[];
      "today": (string)[];
      "sisterTitle": string;
      "sisterDescription": string;
      "teamIntroduction": string;
      "teamTitle": string;
      "boardTitle": string;
      "leadershipTitle": string;
      "leadershipDescription": string;
      "learnAbout": string;
      "sisterDescriptions": (string)[];
      "lessLabel": string;
      "linkedinLabel": string;
      "historyImage": string;
    };
    "contact": {
      "overline": string;
      "title": string;
      "description": string;
      "imageAlt": string;
      "contactLabel": string;
      "expertLabel": string;
    };
  };
  "asagao": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "hero": {
      "venueKey": string;
      "imageKey": string;
      "title": string;
    };
    "introduction": {
      "eyebrow": string;
      "title": string;
      "description": string;
    };
    "features": {
      "experience": {
        "imageKey": string;
        "description": (string)[];
        "eyebrow": string;
        "link": {
          "href": string;
          "label": string;
        };
        "title": string;
      };
      "menu": {
        "imageKey": string;
        "description": (string)[];
        "title": string;
      };
      "atmosphere": {
        "imageKey": string;
        "description": (string)[];
        "title": string;
      };
    };
    "facts": {
      "title": string;
      "items": ({
        "title": string;
        "description": string;
      })[];
    };
    "location": {
      "imageKey": string;
      "title": string;
      "details": ({
        "label": string;
        "value": string;
      })[];
      "map": {
        "href": string;
        "label": string;
        "title": string;
      };
    };
    "contact": {
      "overline": string;
      "title": string;
      "copy": string;
      "imageAlt": string;
      "contactLabel": string;
      "expertLabel": string;
      "phone": string;
      "href": string;
    };
  };
  "status-pages": {
    "thankYou": {
      "metadata": {
        "title": string;
      };
      "heroTitle": string;
      "image": string;
      "imageAlt": string;
      "message": string;
      "home": {
        "href": string;
        "label": string;
      };
      "redesign": {
        "title": string;
        "notice": string;
        "nextTitle": string;
        "steps": ({
          "title": string;
          "description": string;
        })[];
        "contactTitle": string;
        "contactDescription": string;
        "directLabel": string;
        "homeLabel": string;
        "staysLabel": string;
      };
    };
    "bookingConfirmation": {
      "metadata": {
        "title": string;
      };
      "heroTitle": string;
      "title": string;
      "providerStatus": string;
      "supportGuidance": string;
      "phone": string;
      "callLabel": string;
      "contact": {
        "href": string;
        "label": string;
      };
    };
  };
  "partner": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "hero": {
      "title": string;
      "image": string;
    };
    "lead": {
      "label": string;
      "title": string;
      "paragraphs": (string)[];
    };
    "differences": {
      "overline": string;
      "title": string;
      "items": ({
        "description": string;
        "icon": string;
        "title": string;
      })[];
    };
    "reasons": {
      "title": string;
      "items": ({
        "description": string;
        "icon": string;
        "title": string;
      })[];
    };
    "leadership": {
      "title": string;
      "description": string;
      "knowMore": string;
    };
    "contact": {
      "overline": string;
      "title": string;
      "description": string;
      "imageAlt": string;
      "contactLabel": string;
      "expertLabel": string;
    };
  };
  "whistleblower-policy": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "hero": {
      "title": string;
    };
    "introduction": {
      "title": string;
      "paragraphs": (string)[];
    };
    "reportable": {
      "title": string;
      "introduction": string;
      "items": (string)[];
    };
    "reporting": {
      "title": string;
      "introduction": string;
      "emailLabel": string;
      "email": string;
      "writtenLabel": string;
      "recipientTitle": string;
      "contactLabel": string;
      "contactName": string;
      "addressLines": (string)[];
      "anonymity": string;
    };
    "applicability": {
      "title": string;
      "introduction": string;
      "items": (string)[];
    };
    "commitments": {
      "title": string;
      "items": (string)[];
    };
    "exclusions": {
      "title": string;
      "introduction": string;
      "items": (string)[];
    };
    "responsibility": {
      "title": string;
      "paragraphs": (string)[];
    };
  };
  "food-beverages": {
    "metadata": {
      "title": string;
    };
    "hero": {
      "image": string;
      "title": string;
    };
    "introduction": {
      "eyebrow": string;
      "title": string;
      "description": (string)[];
    };
    "restaurants": ({
      "venueKey": string;
      "imageKey": string;
      "link": {
        "href": string;
        "label": string;
      };
    })[];
    "contact": {
      "overline": string;
      "title": string;
      "copy": string;
      "contactLabel": string;
      "expertLabel": string;
      "imageAlt": string;
      "phone": string;
      "href": string;
    };
    "redesign": {
      "description": string;
      "locationsTitle": string;
      "locationsDescription": string;
      "cafeDescription": string;
      "asagaoTitle": string;
      "asagaoDescription": string;
      "contactTitle": string;
      "heroAlt": string;
      "cafeAlt": string;
      "cafeDetails": ({
        "label": string;
        "value": string;
      })[];
      "barAlt": string;
      "cafeEyebrow": string;
      "cafeLocationsLabel": string;
      "bookTable": string;
      "contactDescription": string;
      "callLabel": string;
      "cafeLocationsLink": string;
      "asagaoLink": string;
      "locationsLabel": string;
      "directionsLabel": string;
      "heroImage": string;
      "cafeImage": string;
      "asagaoImage": string;
    };
  };
  "meetings": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "hero": {
      "image": string;
      "title": string;
    };
    "introduction": {
      "title": string;
      "description": string;
    };
    "locations": ({
      "id": string;
      "title": string;
      "rooms": ({
        "venueKey": string;
        "imageKey": string;
        "details": ({
          "label": string;
          "value": string;
        })[];
        "eyebrow": string;
        "link": {
          "href": string;
          "label": string;
        };
      })[];
    })[];
    "contact": {
      "overline": string;
      "title": string;
      "copy": string;
      "contactLabel": string;
      "expertLabel": string;
      "imageAlt": string;
      "phone": string;
      "href": string;
    };
  };
  "destination-gurugram": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "breadcrumbAriaLabel": string;
    "breadcrumbHome": string;
    "breadcrumbSection": string;
    "title": string;
    "introduction": string;
    "propertiesTitle": string;
    "viewAllStays": string;
    "eventsLabel": string;
    "ctaTitle": string;
    "ctaPrimary": string;
    "ctaSecondary": string;
  };
  "cafe-breeze": {
    "metadata": {
      "title": string;
      "description": string;
    };
    "hero": {
      "image": string;
      "title": string;
    };
    "introduction": {
      "eyebrow": string;
      "title": string;
      "description": string;
    };
    "features": ({
      "alt": string;
      "description": (string)[];
      "image": string;
      "link": {
        "href": string;
        "label": string;
      };
      "title": string;
      "venueKey"?: never;
      "imageKey"?: never;
      "details"?: never;
      "eyebrow"?: never;
    } | {
      "venueKey": string;
      "imageKey": string;
      "description": (string)[];
      "details": ({
        "label": string;
        "value": string;
      })[];
      "eyebrow": string;
      "link": {
        "href": string;
        "label": string;
      };
      "alt"?: never;
      "image"?: never;
      "title"?: never;
    })[];
    "locationsIntroduction": {
      "eyebrow": string;
      "title": string;
      "description": string;
    };
    "menu": {
      "alt": string;
      "description": (string)[];
      "image": string;
      "title": string;
    };
    "reservation": {
      "overline": string;
      "title": string;
      "copy": string;
      "href": string;
      "label": string;
    };
    "locationPanel": {
      "ariaLabel": string;
      "linkLabel": string;
      "locations": ({
        "venueKey": string;
        "address": string;
        "href": string;
      })[];
      "propertyLinkLabel": string;
    };
    "contact": {
      "overline": string;
      "title": string;
      "copy": string;
      "contactLabel": string;
      "expertLabel": string;
      "imageAlt": string;
      "phone": string;
      "href": string;
    };
  };
  "help": {
    "title": string;
    "routesAriaLabel": string;
    "routes": ({
      "title": string;
      "description": string;
      "label": string;
      "href": string;
    })[];
    "reservationsLabel": string;
    "officeLabel": string;
    "faqsTitle": string;
    "direct": {
      "title": string;
      "description": string;
      "apartments": string;
      "hotels": string;
      "hotelsDescription": string;
      "events": string;
      "eventsDescription": string;
    };
  };
  "web-story-archive": {
    "title": string;
    "eyebrow": string;
    "description": string;
    "metadata": {
      "title": string;
      "description": string;
    };
  };
};
