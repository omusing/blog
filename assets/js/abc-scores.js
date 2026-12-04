/*
 * Renders every <pre class="abc"> in the page as sheet music.
 * Loaded by _layouts/post.html when a post sets `abc: true` in its front matter.
 * ABCJS is the global provided by the abcjs library (loaded just before this file).
 */
(function () {
  /* abcjs options: https://paulrosen.github.io/abcjs/visual/render-abc-options.html */
  var options = {
    staffwidth: 624,    /* logical width of the staff */
    paddingtop: 5,      /* abcjs defaults are 15 / 30 / 15 / 50 */
    paddingbottom: 5,
    paddingleft: 5,
    paddingright: 5,
    add_classes: true   /* adds abcjs-* classes to SVG parts, handy for CSS */
  };
  /* No responsive: 'resize' on purpose. It wraps the SVG in a box whose padding-bottom is
     the SVG aspect ratio and positions the SVG absolutely. Instead the SVG keeps its natural
     size and CSS (.abc-score svg) shrinks it to fit narrow screens. */

  document.querySelectorAll('pre.abc').forEach(function (pre) {
    var target = document.createElement('div');
    target.className = 'abc-score';
    pre.replaceWith(target);
    /* The explicit call: renderAbc(element, abcText, options) */
    ABCJS.renderAbc(target, pre.textContent.trim(), options);
  });
})();
