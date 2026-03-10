/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroVideoParser from './parsers/hero-video.js';
import carouselPromoParser from './parsers/carousel-promo.js';
import columnsMediaParser from './parsers/columns-media.js';
import columnsFeatureParser from './parsers/columns-feature.js';
import heroBannerParser from './parsers/hero-banner.js';
import columnsSplitParser from './parsers/columns-split.js';
import heroStatementParser from './parsers/hero-statement.js';
import columnsIconParser from './parsers/columns-icon.js';
import columnsTextParser from './parsers/columns-text.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/pearson-cleanup.js';
import sectionsTransformer from './transformers/pearson-sections.js';

// PARSER REGISTRY
const parsers = {
  'hero-video': heroVideoParser,
  'carousel-promo': carouselPromoParser,
  'columns-media': columnsMediaParser,
  'columns-feature': columnsFeatureParser,
  'hero-banner': heroBannerParser,
  'columns-split': columnsSplitParser,
  'hero-statement': heroStatementParser,
  'columns-icon': columnsIconParser,
  'columns-text': columnsTextParser,
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  sectionsTransformer,
];

// PAGE TEMPLATE CONFIGURATION
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Locale homepage landing page with hero banner, audience segment cards, featured content, and promotional sections',
  urls: [
    'https://www.pearson.com/en-us.html',
    'https://www.pearson.com/en-gb.html',
  ],
  blocks: [
    {
      name: 'hero-video',
      instances: ['section.background-video--waves'],
    },
    {
      name: 'carousel-promo',
      instances: ['.carousel-v2.carousel'],
    },
    {
      name: 'columns-media',
      instances: ['section.column-control.flex-layout--vertically-centered:has(.youtube-video)'],
    },
    {
      name: 'columns-feature',
      instances: ['section.column-control:has(.offset-image-bleed-start)'],
    },
    {
      name: 'hero-banner',
      instances: ['section.column-control.bgcolor--background-dark.cc-gradient'],
    },
    {
      name: 'columns-split',
      instances: ['section.column-control:has(.content-tile-color-block--half-img)'],
    },
    {
      name: 'hero-statement',
      instances: ['section.column-control.bgcolor--background-medium-gray .content-tile.content-tile-landscape--60-40'],
    },
    {
      name: 'columns-icon',
      instances: ['section.column-control.bgcolor--background-medium.has-padding-bottom--15 .content-tile.content-tile-landscape--17-83'],
    },
    {
      name: 'columns-text',
      instances: ['section.column-control.flex-layout--pin-cta.bgcolor--background-medium'],
    },
  ],
  sections: [
    {
      id: 'section-1',
      name: 'Hero with Promotional Carousel',
      selector: 'section.column-control.background-video--waves',
      style: 'dark-purple',
      blocks: ['hero-video', 'carousel-promo'],
      defaultContent: [],
    },
    {
      id: 'section-2',
      name: 'Video and See Yourself Bigger',
      selector: 'section.column-control.flex-layout--vertically-centered:has(.youtube-video)',
      style: null,
      blocks: ['columns-media'],
      defaultContent: [],
    },
    {
      id: 'section-3',
      name: 'Study Prep Feature',
      selector: 'section.column-control:has(.offset-image-bleed-start):has(.content-tile__title)',
      style: null,
      blocks: ['columns-feature'],
      defaultContent: [],
    },
    {
      id: 'section-4',
      name: 'College and Career Readiness',
      selector: 'section.column-control.bgcolor--background-dark.cc-gradient',
      style: null,
      blocks: ['hero-banner'],
      defaultContent: [],
    },
    {
      id: 'section-5',
      name: 'Flexible Mobile Learning',
      selector: 'section.column-control.flex-layout--vertically-centered:has(.content-tile__title)',
      style: null,
      blocks: ['columns-feature'],
      defaultContent: [],
    },
    {
      id: 'section-6',
      name: 'Transform Careers',
      selector: 'section.column-control:has(.content-tile-color-block--half-img)',
      style: null,
      blocks: ['columns-split'],
      defaultContent: [],
    },
    {
      id: 'section-7',
      name: 'Learning Never Stops Banner',
      selector: 'section.column-control.bgcolor--background-medium-gray',
      style: 'dark-grey',
      blocks: ['hero-statement'],
      defaultContent: [],
    },
    {
      id: 'section-8',
      name: 'About Pearson',
      selector: [
        'section.column-control.bgcolor--background-medium.has-padding-bottom--15',
        'section.column-control.flex-layout--pin-cta.bgcolor--background-medium',
      ],
      style: 'light-grey',
      blocks: ['columns-icon', 'columns-text'],
      defaultContent: [],
    },
  ],
};

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

// EXPORT DEFAULT CONFIGURATION
export default {
  transform: (payload) => {
    const { document, url, html, params } = payload;

    const main = document.body;

    // 1. Execute beforeTransform transformers (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach((block) => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. Execute afterTransform transformers (final cleanup + section breaks/metadata)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '')
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
