/*
 * Fix for the sidebar navigation of sphinx_rtd_theme (theme.js).
 *
 * The sidebar scrolls along with the page ("sticky navigation"). When a
 * sidebar link is clicked, the theme pauses this (linkScroll = true) so that
 * the jump to the target section does not scroll the sidebar too. It means to
 * resume on the next 'hashchange', but its handler sets linkScroll on the
 * window object instead of on the navigation object, so the pause never ends:
 * from then on the sidebar stays where it is, e.g. still showing the clicked
 * item when the reader scrolls back to the top of the page.
 *
 * This replaces hashChange() with a version that resumes, and also resumes
 * when no 'hashchange' comes (a click on the section that is already in the
 * URL). On resume it takes the current page position as the new starting
 * point, so the sidebar does not jump by the length of the skipped scroll.
 */
(function () {
    'use strict';
    document.addEventListener('DOMContentLoaded', function () {
        var nav = window.SphinxRtdTheme && window.SphinxRtdTheme.Navigation;
        if (!nav || typeof nav.hashChange !== 'function') {
            return;
        }
        nav.hashChange = function () {
            var self = this;
            var resumed = false;
            var resume = function () {
                if (resumed) {
                    return;
                }
                resumed = true;
                self.linkScroll = false;
                self.winPosition = self.win.scrollTop();
            };
            self.linkScroll = true;
            self.win.off('hashchange.navfix').one('hashchange.navfix', resume);
            window.setTimeout(resume, 500);
        };
    });
})();
