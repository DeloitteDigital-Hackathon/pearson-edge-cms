var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-video.js
  function parse(element, { document }) {
    const bgImage = element.querySelector(".background-video__fallback-image, .background-video__container img, video");
    const imageCell = [];
    if (bgImage) {
      const frag = document.createDocumentFragment();
      frag.appendChild(document.createComment(" field:image "));
      if (bgImage.tagName === "VIDEO") {
        const fallbackImg = element.querySelector(".background-video__fallback-image");
        if (fallbackImg) frag.appendChild(fallbackImg);
      } else {
        frag.appendChild(bgImage);
      }
      imageCell.push(frag);
    }
    const heading = element.querySelector(".content-tile__title, h1, h2");
    const subtitle = element.querySelector(".content-tile-text h4, .content-tile-text h5, .content-tile-text p");
    const textCell = [];
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    if (heading) textFrag.appendChild(heading);
    if (subtitle) textFrag.appendChild(subtitle);
    textCell.push(textFrag);
    const cells = [];
    if (imageCell.length) cells.push(imageCell);
    cells.push(textCell);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-video", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-promo.js
  function parse2(element, { document }) {
    const slides = element.querySelectorAll(".slick-slide .carousel__item, .carousel__item");
    const cells = [];
    slides.forEach((slide) => {
      const eyebrow = slide.querySelector(".content-tile__eyebrow, p.content-tile__eyebrow");
      const heading = slide.querySelector(".content-tile__title, h2");
      const descriptionEl = slide.querySelector(".content-tile-text");
      const cta = slide.querySelector(".content-tile-text a");
      const slideType = "carousel-promo-item";
      const contentFrag = document.createDocumentFragment();
      contentFrag.appendChild(document.createComment(" field:content_text "));
      if (eyebrow) contentFrag.appendChild(eyebrow);
      if (heading) contentFrag.appendChild(heading);
      if (descriptionEl) {
        const paras = descriptionEl.querySelectorAll("p");
        paras.forEach((p) => {
          if (!p.querySelector("a")) {
            contentFrag.appendChild(p);
          }
        });
      }
      if (cta) {
        const ctaP = document.createElement("p");
        ctaP.appendChild(cta);
        contentFrag.appendChild(ctaP);
      }
      cells.push([slideType, "", contentFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-promo", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-media.js
  function parse3(element, { document }) {
    const row = element.querySelector(".row");
    const cols = row ? row.querySelectorAll(':scope > [class*="col-"]') : [];
    const col1Frag = document.createDocumentFragment();
    if (cols.length > 0) {
      const videoEl = cols[0].querySelector(".youtube-video-iframe, .youtube-video");
      const videoImg = cols[0].querySelector(".youtube-video-inline-img");
      if (videoImg) {
        col1Frag.appendChild(videoImg);
      } else if (videoEl) {
        col1Frag.appendChild(videoEl);
      }
      const transcript = cols[0].querySelector('.text a, a[href*="transcript"]');
      if (transcript) {
        const p = document.createElement("p");
        p.appendChild(transcript);
        col1Frag.appendChild(p);
      }
    }
    const col2Frag = document.createDocumentFragment();
    if (cols.length > 1) {
      const heading = cols[1].querySelector(".content-tile-text h2, h2");
      const desc = cols[1].querySelector(".content-tile-text p");
      const cta = cols[1].querySelector(".content-tile-text a");
      if (heading) col2Frag.appendChild(heading);
      if (desc) col2Frag.appendChild(desc);
      if (cta) {
        const p = document.createElement("p");
        p.appendChild(cta);
        col2Frag.appendChild(p);
      }
    }
    const cells = [[col1Frag, col2Frag]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-media", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse4(element, { document }) {
    const row = element.querySelector(".row");
    const cols = row ? row.querySelectorAll(':scope > [class*="col-"]') : [];
    let imgCol = null;
    let textCol = null;
    cols.forEach((col) => {
      if (col.querySelector(".offset-image-bleed-start, picture")) {
        if (!imgCol) imgCol = col;
        else textCol = col;
      } else {
        textCol = col;
      }
    });
    const col1Frag = document.createDocumentFragment();
    if (imgCol) {
      const img = imgCol.querySelector("img");
      if (img) col1Frag.appendChild(img);
    }
    const col2Frag = document.createDocumentFragment();
    if (textCol) {
      const heading = textCol.querySelector(".content-tile__title, h2");
      const descEls = textCol.querySelectorAll(".content-tile-text p");
      const ctas = textCol.querySelectorAll(".content-tile-text a");
      if (heading) col2Frag.appendChild(heading);
      descEls.forEach((p) => {
        if (!p.querySelector("a")) col2Frag.appendChild(p);
      });
      ctas.forEach((a) => {
        const p = document.createElement("p");
        p.appendChild(a);
        col2Frag.appendChild(p);
      });
    }
    const cells = [[col1Frag, col2Frag]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-banner.js
  function parse5(element, { document }) {
    const bgImage = element.querySelector('.column-control--bg img, img[class*="bg"]');
    const imageCell = [];
    if (bgImage) {
      const frag = document.createDocumentFragment();
      frag.appendChild(document.createComment(" field:image "));
      frag.appendChild(bgImage);
      imageCell.push(frag);
    }
    const heading = element.querySelector(".content-tile__title, h2");
    const subtitle = element.querySelector(".content-tile-text h5, .content-tile-text h4");
    const descriptions = element.querySelectorAll(".content-tile-text p");
    const cta = element.querySelector(".content-tile-text a");
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    if (heading) textFrag.appendChild(heading);
    if (subtitle) textFrag.appendChild(subtitle);
    descriptions.forEach((p) => {
      if (!p.querySelector("a")) textFrag.appendChild(p);
    });
    if (cta) {
      const p = document.createElement("p");
      p.appendChild(cta);
      textFrag.appendChild(p);
    }
    const cells = [];
    if (imageCell.length) cells.push(imageCell);
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-split.js
  function parse6(element, { document }) {
    const tile = element.querySelector(".content-tile-color-block--half-img, .content-tile");
    const col1Frag = document.createDocumentFragment();
    const img = tile ? tile.querySelector("picture img, img") : null;
    if (img) col1Frag.appendChild(img);
    const col2Frag = document.createDocumentFragment();
    if (tile) {
      const heading = tile.querySelector(".content-tile__title, h2");
      const descEls = tile.querySelectorAll(".content-tile-text p");
      const cta = tile.querySelector(".content-tile-text a");
      if (heading) col2Frag.appendChild(heading);
      descEls.forEach((p) => {
        if (!p.querySelector("a")) col2Frag.appendChild(p);
      });
      if (cta) {
        const p = document.createElement("p");
        p.appendChild(cta);
        col2Frag.appendChild(p);
      }
    }
    const cells = [[col1Frag, col2Frag]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-split", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-statement.js
  function parse7(element, { document }) {
    const img = element.querySelector("picture img, img");
    const imageCell = [];
    if (img) {
      const frag = document.createDocumentFragment();
      frag.appendChild(document.createComment(" field:image "));
      frag.appendChild(img);
      imageCell.push(frag);
    }
    const heading = element.querySelector(".content-tile__title, h2");
    const subtitle = element.querySelector(".content-tile-subtitle, p.content-tile-subtitle");
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    if (heading) textFrag.appendChild(heading);
    if (subtitle) textFrag.appendChild(subtitle);
    const cells = [];
    if (imageCell.length) cells.push(imageCell);
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-statement", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-icon.js
  function parse8(element, { document }) {
    const col1Frag = document.createDocumentFragment();
    const img = element.querySelector("picture img, img");
    if (img) col1Frag.appendChild(img);
    const col2Frag = document.createDocumentFragment();
    const heading = element.querySelector(".content-tile__title, h2");
    const subtitle = element.querySelector(".content-tile-subtitle, p.content-tile-subtitle");
    if (heading) col2Frag.appendChild(heading);
    if (subtitle) col2Frag.appendChild(subtitle);
    const cells = [[col1Frag, col2Frag]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-icon", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-text.js
  function parse9(element, { document }) {
    const row = element.querySelector(".row");
    const cols = row ? row.querySelectorAll(':scope > [class*="col-md-"]') : [];
    const col1Frag = document.createDocumentFragment();
    const col2Frag = document.createDocumentFragment();
    if (cols.length >= 1) {
      const heading = cols[0].querySelector(".content-tile__title, h3");
      const descEls = cols[0].querySelectorAll(".content-tile-text p");
      const cta = cols[0].querySelector(".content-tile-text a");
      if (heading) col1Frag.appendChild(heading);
      descEls.forEach((p) => {
        if (!p.querySelector("a")) col1Frag.appendChild(p);
      });
      if (cta) {
        const p = document.createElement("p");
        p.appendChild(cta);
        col1Frag.appendChild(p);
      }
    }
    if (cols.length >= 2) {
      const heading = cols[1].querySelector(".content-tile__title, h3");
      const descEls = cols[1].querySelectorAll(".content-tile-text p");
      const cta = cols[1].querySelector(".content-tile-text a");
      if (heading) col2Frag.appendChild(heading);
      descEls.forEach((p) => {
        if (!p.querySelector("a")) col2Frag.appendChild(p);
      });
      if (cta) {
        const p = document.createElement("p");
        p.appendChild(cta);
        col2Frag.appendChild(p);
      }
    }
    const cells = [[col1Frag, col2Frag]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-text", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/pearson-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [
        "#pi_op_frame_pearson",
        "#pi_rp_frame",
        ".skip-nav"
      ]);
      element.querySelectorAll(".slick-slide").forEach((slide) => {
        slide.style.removeProperty("width");
        slide.style.removeProperty("display");
      });
      WebImporter.DOMUtils.remove(element, [".yt-overlay"]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header",
        "footer",
        ".to-top-button",
        "#accessibility__announcement",
        "iframe",
        "link",
        "noscript",
        "source"
      ]);
      element.querySelectorAll("*").forEach((el) => {
        el.removeAttribute("data-track");
        el.removeAttribute("onclick");
        el.removeAttribute("data-analytics");
      });
    }
  }

  // tools/importer/transformers/pearson-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const { document } = payload;
      const template = payload.template;
      if (!template || !template.sections || template.sections.length < 2) return;
      const sections = template.sections;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        for (const sel of selectors) {
          sectionEl = element.querySelector(sel);
          if (sectionEl) break;
        }
        if (!sectionEl) continue;
        if (section.style) {
          const sectionMetaBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(sectionMetaBlock);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-video": parse,
    "carousel-promo": parse2,
    "columns-media": parse3,
    "columns-feature": parse4,
    "hero-banner": parse5,
    "columns-split": parse6,
    "hero-statement": parse7,
    "columns-icon": parse8,
    "columns-text": parse9
  };
  var transformers = [
    transform,
    transform2
  ];
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Locale homepage landing page with hero banner, audience segment cards, featured content, and promotional sections",
    urls: [
      "https://www.pearson.com/en-us.html",
      "https://www.pearson.com/en-gb.html"
    ],
    blocks: [
      {
        name: "hero-video",
        instances: ["section.background-video--waves"]
      },
      {
        name: "carousel-promo",
        instances: [".carousel-v2.carousel"]
      },
      {
        name: "columns-media",
        instances: ["section.column-control.flex-layout--vertically-centered:has(.youtube-video)"]
      },
      {
        name: "columns-feature",
        instances: ["section.column-control:has(.offset-image-bleed-start)"]
      },
      {
        name: "hero-banner",
        instances: ["section.column-control.bgcolor--background-dark.cc-gradient"]
      },
      {
        name: "columns-split",
        instances: ["section.column-control:has(.content-tile-color-block--half-img)"]
      },
      {
        name: "hero-statement",
        instances: ["section.column-control.bgcolor--background-medium-gray .content-tile.content-tile-landscape--60-40"]
      },
      {
        name: "columns-icon",
        instances: ["section.column-control.bgcolor--background-medium.has-padding-bottom--15 .content-tile.content-tile-landscape--17-83"]
      },
      {
        name: "columns-text",
        instances: ["section.column-control.flex-layout--pin-cta.bgcolor--background-medium"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero with Promotional Carousel",
        selector: "section.column-control.background-video--waves",
        style: "dark-purple",
        blocks: ["hero-video", "carousel-promo"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Video and See Yourself Bigger",
        selector: "section.column-control.flex-layout--vertically-centered:has(.youtube-video)",
        style: null,
        blocks: ["columns-media"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Study Prep Feature",
        selector: "section.column-control:has(.offset-image-bleed-start):has(.content-tile__title)",
        style: null,
        blocks: ["columns-feature"],
        defaultContent: []
      },
      {
        id: "section-4",
        name: "College and Career Readiness",
        selector: "section.column-control.bgcolor--background-dark.cc-gradient",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Flexible Mobile Learning",
        selector: "section.column-control.flex-layout--vertically-centered:has(.content-tile__title)",
        style: null,
        blocks: ["columns-feature"],
        defaultContent: []
      },
      {
        id: "section-6",
        name: "Transform Careers",
        selector: "section.column-control:has(.content-tile-color-block--half-img)",
        style: null,
        blocks: ["columns-split"],
        defaultContent: []
      },
      {
        id: "section-7",
        name: "Learning Never Stops Banner",
        selector: "section.column-control.bgcolor--background-medium-gray",
        style: "dark-grey",
        blocks: ["hero-statement"],
        defaultContent: []
      },
      {
        id: "section-8",
        name: "About Pearson",
        selector: [
          "section.column-control.bgcolor--background-medium.has-padding-bottom--15",
          "section.column-control.flex-layout--pin-cta.bgcolor--background-medium"
        ],
        style: "light-grey",
        blocks: ["columns-icon", "columns-text"],
        defaultContent: []
      }
    ]
  };
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, html, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
