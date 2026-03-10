/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Pearson site cleanup.
 * Selectors from captured DOM of https://www.pearson.com/en-us.html
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove login iframes (found: #pi_op_frame_pearson, #pi_rp_frame)
    WebImporter.DOMUtils.remove(element, [
      '#pi_op_frame_pearson',
      '#pi_rp_frame',
      '.skip-nav',
    ]);

    // Remove slick carousel state classes that may interfere with parsing
    element.querySelectorAll('.slick-slide').forEach((slide) => {
      slide.style.removeProperty('width');
      slide.style.removeProperty('display');
    });

    // Remove YouTube privacy overlays that obscure video content
    WebImporter.DOMUtils.remove(element, ['.yt-overlay']);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove non-authorable content: header, footer, back-to-top, accessibility announcements
    WebImporter.DOMUtils.remove(element, [
      'header',
      'footer',
      '.to-top-button',
      '#accessibility__announcement',
      'iframe',
      'link',
      'noscript',
      'source',
    ]);

    // Remove tracking and non-content attributes
    element.querySelectorAll('*').forEach((el) => {
      el.removeAttribute('data-track');
      el.removeAttribute('onclick');
      el.removeAttribute('data-analytics');
    });
  }
}
