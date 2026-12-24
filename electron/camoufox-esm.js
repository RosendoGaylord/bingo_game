'use strict';

module.exports.getLaunchOptions = async () => (await import('camoufox-js')).launchOptions;
module.exports.getPkgman = () => import('camoufox-js/dist/pkgman.js');
module.exports.getLocale = () => import('camoufox-js/dist/locale.js');
