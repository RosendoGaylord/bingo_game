import { a as Z, i as i0, n, r, t as i1 } from "./jsx-runtime-Dt23C2TC.js";
import { a, f as _Component3, i as _Component2, l as _Component4, n as _Component, r as i6 } from "./BrowserIcons-BYfdJ6b1.js";
import { a as i7, r as i8 } from "./utils-BuJuS_Iz.js";
import { t as i9 } from "./Toast-nP0cAXBI.js";
import { t as _Component5 } from "./BookedCard-BtOvIgqB.js";
var h = r();
var g = n();
var _;
(function (ij) {
  ij[ij.Document = 0] = "Document";
  ij[ij.DocumentType = 1] = "DocumentType";
  ij[ij.Element = 2] = "Element";
  ij[ij.Text = 3] = "Text";
  ij[ij.CDATA = 4] = "CDATA";
  ij[ij.Comment = 5] = "Comment";
})(_ ||= {});
function ee(ij) {
  return ij.nodeType === ij.ELEMENT_NODE;
}
function v(ij) {
  return ij?.host?.shadowRoot === ij;
}
function y(ij) {
  return Object.prototype.toString.call(ij) === "[object ShadowRoot]";
}
function b(ij) {
  if (ij.includes(" background-clip: text;") && !ij.includes(" -webkit-background-clip: text;")) {
    ij = ij.replace(" background-clip: text;", " -webkit-background-clip: text; background-clip: text;");
  }
  return ij;
}
function x(ij) {
  try {
    var iz = ij.rules || ij.cssRules;
    if (iz) {
      return b(Array.from(iz).map(te).join(""));
    } else {
      return null;
    }
  } catch {
    return null;
  }
}
function te(ij) {
  var iz = ij.cssText;
  if (S(ij)) {
    try {
      iz = x(ij.styleSheet) || iz;
    } catch {}
  }
  return iz;
}
function S(ij) {
  return "styleSheet" in ij;
}
var ne = function () {
  function ij() {
    this.idNodeMap = new Map();
    this.nodeMetaMap = new WeakMap();
  }
  ij.prototype.getId = function (iz) {
    if (iz) {
      return this.getMeta(iz)?.id ?? -1;
    } else {
      return -1;
    }
  };
  ij.prototype.getNode = function (iz) {
    return this.idNodeMap.get(iz) || null;
  };
  ij.prototype.getIds = function () {
    return Array.from(this.idNodeMap.keys());
  };
  ij.prototype.getMeta = function (iz) {
    return this.nodeMetaMap.get(iz) || null;
  };
  ij.prototype.removeNodeFromMap = function (iz) {
    var iI = this;
    var ib = this.getId(iz);
    this.idNodeMap.delete(ib);
    if (iz.childNodes) {
      iz.childNodes.forEach(function (id) {
        return iI.removeNodeFromMap(id);
      });
    }
  };
  ij.prototype.has = function (iz) {
    return this.idNodeMap.has(iz);
  };
  ij.prototype.hasNode = function (iz) {
    return this.nodeMetaMap.has(iz);
  };
  ij.prototype.add = function (iz, iI) {
    var ib = iI.id;
    this.idNodeMap.set(ib, iz);
    this.nodeMetaMap.set(iz, iI);
  };
  ij.prototype.replace = function (iz, iI) {
    var ib = this.getNode(iz);
    if (ib) {
      var id = this.nodeMetaMap.get(ib);
      if (id) {
        this.nodeMetaMap.set(iI, id);
      }
    }
    this.idNodeMap.set(iz, iI);
  };
  ij.prototype.reset = function () {
    this.idNodeMap = new Map();
    this.nodeMetaMap = new WeakMap();
  };
  return ij;
}();
function C() {
  return new ne();
}
function w(ij) {
  var iz = ij.maskInputOptions;
  var iI = ij.tagName;
  var ib = ij.type;
  var id = ij.value;
  var iU = ij.maskInputFn;
  var iY = id || "";
  if (iz[iI.toLowerCase()] || iz[ib]) {
    iY = iU ? iU(iY) : "*".repeat(iY.length);
  }
  return iY;
}
var T = "__rrweb_original__";
function re(ij) {
  var iz = ij.getContext("2d");
  if (!iz) {
    return !0;
  }
  for (var iI = 50, ib = 0; ib < ij.width; ib += iI) {
    for (var id = 0; id < ij.height; id += iI) {
      var iU = iz.getImageData;
      var iY = T in iU ? iU[T] : iU;
      if (new Uint32Array(iY.call(iz, ib, id, Math.min(iI, ij.width - ib), Math.min(iI, ij.height - id)).data.buffer).some(function (iM) {
        return iM !== 0;
      })) {
        return !1;
      }
    }
  }
  return !0;
}
var E = 1;
var D = RegExp("[^a-z0-9-_:]");
function O() {
  return E++;
}
function ie(ij) {
  if (ij instanceof HTMLFormElement) {
    return "form";
  }
  var iz = ij.tagName.toLowerCase().trim();
  if (D.test(iz)) {
    return "div";
  } else {
    return iz;
  }
}
function k(ij) {
  if (ij.cssRules) {
    return Array.from(ij.cssRules).map(function (iz) {
      return iz.cssText || "";
    }).join("");
  } else {
    return "";
  }
}
function ae(ij) {
  var iz = "";
  iz = ij.indexOf("//") > -1 ? ij.split("/").slice(0, 3).join("/") : ij.split("/")[0];
  iz = iz.split("?")[0];
  return iz;
}
var A;
var oe;
var j = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm;
var M = /^(?!www\.|(?:http|ftp)s?:\/\/|[A-Za-z]:\\|\/\/|#).*/;
var N = /^(data:)([^,]*),(.*)/i;
function se(ij, iz) {
  return (ij || "").replace(j, function (iI, ib, id, iU, iY, iM) {
    var iP = id || iY || iM;
    var ih = ib || iU || "";
    if (!iP) {
      return iI;
    }
    if (!M.test(iP) || N.test(iP)) {
      return "url(" + ih + iP + ih + ")";
    }
    if (iP[0] === "/") {
      return "url(" + ih + (ae(iz) + iP) + ih + ")";
    }
    var iH = iz.split("/");
    var is = iP.split("/");
    iH.pop();
    for (var iL = 0, il = is; iL < il.length; iL++) {
      var iB = il[iL];
      if (iB !== ".") {
        if (iB === "..") {
          iH.pop();
        } else {
          iH.push(iB);
        }
      }
    }
    return "url(" + ih + iH.join("/") + ih + ")";
  });
}
var ce = /^[^ \t\n\r\u000c]+/;
var P = /^[, \t\n\r\u000c]+/;
function le(ij, iz) {
  if (iz.trim() === "") {
    return iz;
  }
  var iI = 0;
  function ib(ih) {
    var iH;
    var is = ih.exec(iz.substring(iI));
    if (is) {
      iH = is[0];
      iI += iH.length;
      return iH;
    } else {
      return "";
    }
  }
  var id = [];
  for (; ib(P), !(iI >= iz.length);) {
    var iU = ib(ce);
    if (iU.slice(-1) === ",") {
      iU = ue(ij, iU.substring(0, iU.length - 1));
      id.push(iU);
    } else {
      var iY = "";
      iU = ue(ij, iU);
      var iM = false;
      for (;;) {
        var iP = iz.charAt(iI);
        if (iP === "") {
          id.push((iU + iY).trim());
          break;
        } else if (iM) {
          if (iP === ")") {
            iM = false;
          }
        } else if (iP === ",") {
          iI += 1;
          id.push((iU + iY).trim());
          break;
        } else if (iP === "(") {
          iM = true;
        }
        iY += iP;
        iI += 1;
      }
    }
  }
  return id.join(", ");
}
function ue(ij, iz) {
  if (!iz || iz.trim() === "") {
    return iz;
  }
  var iI = ij.createElement("a");
  iI.href = iz;
  return iI.href;
}
function de(ij) {
  return ij.tagName === "svg" || !!ij.ownerSVGElement;
}
function fe() {
  var ij = document.createElement("a");
  ij.href = "";
  return ij.href;
}
function pe(ij, iz, iI, ib) {
  if (iI === "src" || iI === "href" && ib && (iz !== "use" || ib[0] !== "#") || iI === "xlink:href" && ib && ib[0] !== "#" || iI === "background" && ib && (iz === "table" || iz === "td" || iz === "th")) {
    return ue(ij, ib);
  } else if (iI === "srcset" && ib) {
    return le(ij, ib);
  } else if (iI === "style" && ib) {
    return se(ib, fe());
  } else if (iz === "object" && iI === "data" && ib) {
    return ue(ij, ib);
  } else {
    return ib;
  }
}
function me(ij, iz, iI) {
  if (typeof iz == "string") {
    if (ij.classList.contains(iz)) {
      return !0;
    }
  } else {
    for (var ib = ij.classList.length; ib--;) {
      var id = ij.classList[ib];
      if (iz.test(id)) {
        return !0;
      }
    }
  }
  if (iI) {
    return ij.matches(iI);
  } else {
    return false;
  }
}
function he(ij, iz, iI) {
  if (!ij) {
    return !1;
  }
  if (ij.nodeType !== ij.ELEMENT_NODE) {
    if (iI) {
      return he(ij.parentNode, iz, iI);
    } else {
      return false;
    }
  }
  for (var ib = ij.classList.length; ib--;) {
    var id = ij.classList[ib];
    if (iz.test(id)) {
      return !0;
    }
  }
  if (iI) {
    return he(ij.parentNode, iz, iI);
  } else {
    return false;
  }
}
function ge(ij, iz, iI) {
  var ib = ij.nodeType === ij.ELEMENT_NODE ? ij : ij.parentElement;
  if (ib === null) {
    return !1;
  }
  if (typeof iz == "string") {
    if (ib.classList.contains(iz) || ib.closest("." + iz)) {
      return !0;
    }
  } else if (he(ib, iz, !0)) {
    return !0;
  }
  return !!iI && (!!ib.matches(iI) || !!ib.closest(iI));
}
function _e(ij, iz, iI) {
  var ib = ij.contentWindow;
  if (ib) {
    var id = !1;
    var iU;
    try {
      iU = ib.document.readyState;
    } catch {
      return;
    }
    if (iU !== "complete") {
      var iY = setTimeout(function () {
        id ||= (iz(), !0);
      }, iI);
      ij.addEventListener("load", function () {
        clearTimeout(iY);
        id = !0;
        iz();
      });
      return;
    }
    var iM = "about:blank";
    if (ib.location.href !== iM || ij.src === iM || ij.src === "") {
      setTimeout(iz, 0);
      return ij.addEventListener("load", iz);
    }
    ij.addEventListener("load", iz);
  }
}
function ve(ij, iz, iI) {
  var ib = !1;
  var id;
  try {
    id = ij.sheet;
  } catch {
    return;
  }
  if (!id) {
    var iU = setTimeout(function () {
      ib ||= (iz(), !0);
    }, iI);
    ij.addEventListener("load", function () {
      clearTimeout(iU);
      ib = !0;
      iz();
    });
  }
}
function ye(ij, iz) {
  var iI = iz.doc;
  var ib = iz.mirror;
  var id = iz.blockClass;
  var iU = iz.blockSelector;
  var iY = iz.maskTextClass;
  var iM = iz.maskTextSelector;
  var iP = iz.inlineStylesheet;
  var ih = iz.maskInputOptions;
  var iH = ih === undefined ? {} : ih;
  var is = iz.maskTextFn;
  var iL = iz.maskInputFn;
  var il = iz.dataURLOptions;
  var iB = il === undefined ? {} : il;
  var iE = iz.inlineImages;
  var io = iz.recordCanvas;
  var ic = iz.keepIframeSrcFn;
  var iQ = iz.newlyAddedElement;
  var iD = iQ === undefined ? !1 : iQ;
  var iw = be(iI, ib);
  switch (ij.nodeType) {
    case ij.DOCUMENT_NODE:
      if (ij.compatMode === "CSS1Compat") {
        return {
          type: _.Document,
          childNodes: []
        };
      } else {
        return {
          type: _.Document,
          childNodes: [],
          compatMode: ij.compatMode
        };
      }
    case ij.DOCUMENT_TYPE_NODE:
      return {
        type: _.DocumentType,
        name: ij.name,
        publicId: ij.publicId,
        systemId: ij.systemId,
        rootId: iw
      };
    case ij.ELEMENT_NODE:
      return Se(ij, {
        doc: iI,
        blockClass: id,
        blockSelector: iU,
        inlineStylesheet: iP,
        maskInputOptions: iH,
        maskInputFn: iL,
        dataURLOptions: iB,
        inlineImages: iE,
        recordCanvas: io,
        keepIframeSrcFn: ic,
        newlyAddedElement: iD,
        rootId: iw
      });
    case ij.TEXT_NODE:
      return xe(ij, {
        maskTextClass: iY,
        maskTextSelector: iM,
        maskTextFn: is,
        rootId: iw
      });
    case ij.CDATA_SECTION_NODE:
      return {
        type: _.CDATA,
        textContent: "",
        rootId: iw
      };
    case ij.COMMENT_NODE:
      return {
        type: _.Comment,
        textContent: ij.textContent || "",
        rootId: iw
      };
    default:
      return !1;
  }
}
function be(ij, iz) {
  if (iz.hasNode(ij)) {
    var iI = iz.getId(ij);
    if (iI === 1) {
      return undefined;
    } else {
      return iI;
    }
  }
}
function xe(ij, iz) {
  var iI = iz.maskTextClass;
  var ib = iz.maskTextSelector;
  var id = iz.maskTextFn;
  var iU = iz.rootId;
  var iY = ij.parentNode && ij.parentNode.tagName;
  var iM = ij.textContent;
  var iP = iY === "STYLE" ? !0 : undefined;
  var ih = iY === "SCRIPT" ? !0 : undefined;
  if (iP && iM) {
    try {
      if (!ij.nextSibling && !ij.previousSibling) {
        if (ij.parentNode.sheet?.cssRules) {
          iM = k(ij.parentNode.sheet);
        }
      }
    } catch (iH) {
      console.warn("Cannot get CSS styles from text's parentNode. Error: " + iH, ij);
    }
    iM = se(iM, fe());
  }
  if (ih) {
    iM = "SCRIPT_PLACEHOLDER";
  }
  if (!iP && !ih && iM && ge(ij, iI, ib)) {
    iM = id ? id(iM) : iM.replace(/[\S]/g, "*");
  }
  return {
    type: _.Text,
    textContent: iM || "",
    isStyle: iP,
    rootId: iU
  };
}
function Se(ij, iz) {
  var iI = iz.doc;
  var ib = iz.blockClass;
  var id = iz.blockSelector;
  var iU = iz.inlineStylesheet;
  var iY = iz.maskInputOptions;
  var iM = iY === undefined ? {} : iY;
  var iP = iz.maskInputFn;
  var ih = iz.dataURLOptions;
  var iH = ih === undefined ? {} : ih;
  var is = iz.inlineImages;
  var iL = iz.recordCanvas;
  var il = iz.keepIframeSrcFn;
  var iB = iz.newlyAddedElement;
  var iE = iB === undefined ? false : iB;
  var io = iz.rootId;
  var ic = me(ij, ib, id);
  var iQ = ie(ij);
  var iD = {};
  for (var iw = ij.attributes.length, iG = 0; iG < iw; iG++) {
    var ik = ij.attributes[iG];
    iD[ik.name] = pe(iI, iQ, ik.name, ik.value);
  }
  if (iQ === "link" && iU) {
    var iX = Array.from(iI.styleSheets).find(function (iK) {
      return iK.href === ij.href;
    });
    var iv = null;
    if (iX) {
      iv = x(iX);
    }
    if (iv) {
      delete iD.rel;
      delete iD.href;
      iD._cssText = se(iv, iX.href);
    }
  }
  if (iQ === "style" && ij.sheet && !(ij.innerText || ij.textContent || "").trim().length) {
    var iv = x(ij.sheet);
    if (iv) {
      iD._cssText = se(iv, fe());
    }
  }
  if (iQ === "input" || iQ === "textarea" || iQ === "select") {
    var iT = ij.value;
    var iV = ij.checked;
    if (iD.type !== "radio" && iD.type !== "checkbox" && iD.type !== "submit" && iD.type !== "button" && iT) {
      iD.value = w({
        type: iD.type,
        tagName: iQ,
        value: iT,
        maskInputOptions: iM,
        maskInputFn: iP
      });
    } else if (iV) {
      iD.checked = iV;
    }
  }
  if (iQ === "option") {
    if (ij.selected && !iM.select) {
      iD.selected = true;
    } else {
      delete iD.selected;
    }
  }
  if (iQ === "canvas" && iL) {
    if (ij.__context === "2d") {
      if (!re(ij)) {
        iD.rr_dataURL = ij.toDataURL(iH.type, iH.quality);
      }
    } else if (!("__context" in ij)) {
      var ia = ij.toDataURL(iH.type, iH.quality);
      var iq = document.createElement("canvas");
      iq.width = ij.width;
      iq.height = ij.height;
      if (ia !== iq.toDataURL(iH.type, iH.quality)) {
        iD.rr_dataURL = ia;
      }
    }
  }
  if (iQ === "img" && is) {
    if (!A) {
      A = iI.createElement("canvas");
      oe = A.getContext("2d");
    }
    var iC = ij;
    var iJ = iC.crossOrigin;
    iC.crossOrigin = "anonymous";
    function iF() {
      try {
        A.width = iC.naturalWidth;
        A.height = iC.naturalHeight;
        oe.drawImage(iC, 0, 0);
        iD.rr_dataURL = A.toDataURL(iH.type, iH.quality);
      } catch (iK) {
        console.warn("Cannot inline img src=" + iC.currentSrc + "! Error: " + iK);
      }
      if (iJ) {
        iD.crossOrigin = iJ;
      } else {
        iC.removeAttribute("crossorigin");
      }
    }
    if (iC.complete && iC.naturalWidth !== 0) {
      iF();
    } else {
      iC.onload = iF;
    }
  }
  if (iQ === "audio" || iQ === "video") {
    iD.rr_mediaState = ij.paused ? "paused" : "played";
    iD.rr_mediaCurrentTime = ij.currentTime;
  }
  if (!iE) {
    if (ij.scrollLeft) {
      iD.rr_scrollLeft = ij.scrollLeft;
    }
    if (ij.scrollTop) {
      iD.rr_scrollTop = ij.scrollTop;
    }
  }
  if (ic) {
    var iN = ij.getBoundingClientRect();
    var iR = iN.width;
    var ig = iN.height;
    iD = {
      class: iD.class,
      rr_width: iR + "px",
      rr_height: ig + "px"
    };
  }
  if (iQ === "iframe" && !il(iD.src)) {
    if (!ij.contentDocument) {
      iD.rr_src = iD.src;
    }
    delete iD.src;
  }
  return {
    type: _.Element,
    tagName: iQ,
    attributes: iD,
    childNodes: [],
    isSVG: de(ij) || undefined,
    needBlock: ic,
    rootId: io
  };
}
function F(ij) {
  if (ij === undefined) {
    return "";
  } else {
    return ij.toLowerCase();
  }
}
function Ce(ij, iz) {
  return !!iz.comment && ij.type === _.Comment || ij.type === _.Element && (!!iz.script && (ij.tagName === "script" || ij.tagName === "link" && ij.attributes.rel === "preload" && ij.attributes.as === "script" || ij.tagName === "link" && ij.attributes.rel === "prefetch" && typeof ij.attributes.href == "string" && !!ij.attributes.href.endsWith(".js")) || !!iz.headFavicon && (ij.tagName === "link" && ij.attributes.rel === "shortcut icon" || ij.tagName === "meta" && (!!F(ij.attributes.name).match(/^msapplication-tile(image|color)$/) || F(ij.attributes.name) === "application-name" || F(ij.attributes.rel) === "icon" || F(ij.attributes.rel) === "apple-touch-icon" || F(ij.attributes.rel) === "shortcut icon")) || ij.tagName === "meta" && (!!iz.headMetaDescKeywords && !!F(ij.attributes.name).match(/^description|keywords$/) || !!iz.headMetaSocial && (!!F(ij.attributes.property).match(/^(og|twitter|fb):/) || !!F(ij.attributes.name).match(/^(og|twitter):/) || F(ij.attributes.name) === "pinterest") || !!iz.headMetaRobots && (F(ij.attributes.name) === "robots" || F(ij.attributes.name) === "googlebot" || F(ij.attributes.name) === "bingbot") || !!iz.headMetaHttpEquiv && ij.attributes["http-equiv"] !== undefined || !!iz.headMetaAuthorship && (F(ij.attributes.name) === "author" || F(ij.attributes.name) === "generator" || F(ij.attributes.name) === "framework" || F(ij.attributes.name) === "publisher" || F(ij.attributes.name) === "progid" || !!F(ij.attributes.property).match(/^article:/) || !!F(ij.attributes.property).match(/^product:/)) || !!iz.headMetaVerification && (F(ij.attributes.name) === "google-site-verification" || F(ij.attributes.name) === "yandex-verification" || F(ij.attributes.name) === "csrf-token" || F(ij.attributes.name) === "p:domain_verify" || F(ij.attributes.name) === "verify-v1" || F(ij.attributes.name) === "verification" || F(ij.attributes.name) === "shopify-checkout-api-token")));
}
function I(ij, iz) {
  var iI = iz.doc;
  var ib = iz.mirror;
  var id = iz.blockClass;
  var iU = iz.blockSelector;
  var iY = iz.maskTextClass;
  var iM = iz.maskTextSelector;
  var iP = iz.skipChild;
  var ih = iP === undefined ? !1 : iP;
  var iH = iz.inlineStylesheet;
  var is = iH === undefined ? !0 : iH;
  var iL = iz.maskInputOptions;
  var il = iL === undefined ? {} : iL;
  var iB = iz.maskTextFn;
  var iE = iz.maskInputFn;
  var io = iz.slimDOMOptions;
  var ic = iz.dataURLOptions;
  var iQ = ic === undefined ? {} : ic;
  var iD = iz.inlineImages;
  var iw = iD === undefined ? !1 : iD;
  var iG = iz.recordCanvas;
  var ik = iG === undefined ? !1 : iG;
  var iX = iz.onSerialize;
  var iv = iz.onIframeLoad;
  var iT = iz.iframeLoadTimeout;
  var iV = iT === undefined ? 5000 : iT;
  var ia = iz.onStylesheetLoad;
  var iq = iz.stylesheetLoadTimeout;
  var iC = iq === undefined ? 5000 : iq;
  var iJ = iz.keepIframeSrcFn;
  var iF = iJ === undefined ? function () {
    return !1;
  } : iJ;
  var iN = iz.newlyAddedElement;
  var iR = iN === undefined ? !1 : iN;
  var ig = iz.preserveWhiteSpace;
  var iK = ig === undefined ? !0 : ig;
  var iy = ye(ij, {
    doc: iI,
    mirror: ib,
    blockClass: id,
    blockSelector: iU,
    maskTextClass: iY,
    maskTextSelector: iM,
    inlineStylesheet: is,
    maskInputOptions: il,
    maskTextFn: iB,
    maskInputFn: iE,
    dataURLOptions: iQ,
    inlineImages: iw,
    recordCanvas: ik,
    keepIframeSrcFn: iF,
    newlyAddedElement: iR
  });
  if (!iy) {
    console.warn(ij, "not serialized");
    return null;
  }
  var ix = ib.hasNode(ij) ? ib.getId(ij) : Ce(iy, io) || !iK && iy.type === _.Text && !iy.isStyle && !iy.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : O();
  var iZ = Object.assign(iy, {
    id: ix
  });
  ib.add(ij, iZ);
  if (ix === -2) {
    return null;
  }
  if (iX) {
    iX(ij);
  }
  var ir = !ih;
  if (iZ.type === _.Element) {
    ir &&= !iZ.needBlock;
    delete iZ.needBlock;
    var iA = ij.shadowRoot;
    if (iA && y(iA)) {
      iZ.isShadowHost = true;
    }
  }
  if ((iZ.type === _.Document || iZ.type === _.Element) && ir) {
    if (io.headWhitespace && iZ.type === _.Element && iZ.tagName === "head") {
      iK = false;
    }
    var iO = {
      doc: iI,
      mirror: ib,
      blockClass: id,
      blockSelector: iU,
      maskTextClass: iY,
      maskTextSelector: iM,
      skipChild: ih,
      inlineStylesheet: is,
      maskInputOptions: il,
      maskTextFn: iB,
      maskInputFn: iE,
      slimDOMOptions: io,
      dataURLOptions: iQ,
      inlineImages: iw,
      recordCanvas: ik,
      preserveWhiteSpace: iK,
      onSerialize: iX,
      onIframeLoad: iv,
      iframeLoadTimeout: iV,
      onStylesheetLoad: ia,
      stylesheetLoadTimeout: iC,
      keepIframeSrcFn: iF
    };
    for (var im = 0, iW = Array.from(ij.childNodes); im < iW.length; im++) {
      var iu = iW[im];
      var iS = I(iu, iO);
      if (iS) {
        iZ.childNodes.push(iS);
      }
    }
    if (ee(ij) && ij.shadowRoot) {
      for (var ip = 0, j0 = Array.from(ij.shadowRoot.childNodes); ip < j0.length; ip++) {
        var iu = j0[ip];
        var iS = I(iu, iO);
        if (iS) {
          if (y(ij.shadowRoot)) {
            iS.isShadow = true;
          }
          iZ.childNodes.push(iS);
        }
      }
    }
  }
  if (ij.parentNode && v(ij.parentNode) && y(ij.parentNode)) {
    iZ.isShadow = true;
  }
  if (iZ.type === _.Element && iZ.tagName === "iframe") {
    _e(ij, function () {
      var j1 = ij.contentDocument;
      if (j1 && iv) {
        var j2 = I(j1, {
          doc: j1,
          mirror: ib,
          blockClass: id,
          blockSelector: iU,
          maskTextClass: iY,
          maskTextSelector: iM,
          skipChild: false,
          inlineStylesheet: is,
          maskInputOptions: il,
          maskTextFn: iB,
          maskInputFn: iE,
          slimDOMOptions: io,
          dataURLOptions: iQ,
          inlineImages: iw,
          recordCanvas: ik,
          preserveWhiteSpace: iK,
          onSerialize: iX,
          onIframeLoad: iv,
          iframeLoadTimeout: iV,
          onStylesheetLoad: ia,
          stylesheetLoadTimeout: iC,
          keepIframeSrcFn: iF
        });
        if (j2) {
          iv(ij, j2);
        }
      }
    }, iV);
  }
  if (iZ.type === _.Element && iZ.tagName === "link" && iZ.attributes.rel === "stylesheet") {
    ve(ij, function () {
      if (ia) {
        var j1 = I(ij, {
          doc: iI,
          mirror: ib,
          blockClass: id,
          blockSelector: iU,
          maskTextClass: iY,
          maskTextSelector: iM,
          skipChild: false,
          inlineStylesheet: is,
          maskInputOptions: il,
          maskTextFn: iB,
          maskInputFn: iE,
          slimDOMOptions: io,
          dataURLOptions: iQ,
          inlineImages: iw,
          recordCanvas: ik,
          preserveWhiteSpace: iK,
          onSerialize: iX,
          onIframeLoad: iv,
          iframeLoadTimeout: iV,
          onStylesheetLoad: ia,
          stylesheetLoadTimeout: iC,
          keepIframeSrcFn: iF
        });
        if (j1) {
          ia(ij, j1);
        }
      }
    }, iC);
  }
  return iZ;
}
function we(ij, iz) {
  var iI = iz || {};
  var ib = iI.mirror;
  var id = ib === undefined ? new ne() : ib;
  var iU = iI.blockClass;
  var iY = iU === undefined ? "rr-block" : iU;
  var iM = iI.blockSelector;
  var iP = iM === undefined ? null : iM;
  var ih = iI.maskTextClass;
  var iH = ih === undefined ? "rr-mask" : ih;
  var is = iI.maskTextSelector;
  var iL = is === undefined ? null : is;
  var il = iI.inlineStylesheet;
  var iB = il === undefined ? !0 : il;
  var iE = iI.inlineImages;
  var io = iE === undefined ? !1 : iE;
  var ic = iI.recordCanvas;
  var iQ = ic === undefined ? !1 : ic;
  var iD = iI.maskAllInputs;
  var iw = iD === undefined ? !1 : iD;
  var iG = iI.maskTextFn;
  var ik = iI.maskInputFn;
  var iX = iI.slimDOM;
  var iv = iX === undefined ? !1 : iX;
  var iT = iI.dataURLOptions;
  var iV = iI.preserveWhiteSpace;
  var ia = iI.onSerialize;
  var iq = iI.onIframeLoad;
  var iC = iI.iframeLoadTimeout;
  var iJ = iI.onStylesheetLoad;
  var iF = iI.stylesheetLoadTimeout;
  var iN = iI.keepIframeSrcFn;
  return I(ij, {
    doc: ij,
    mirror: id,
    blockClass: iY,
    blockSelector: iP,
    maskTextClass: iH,
    maskTextSelector: iL,
    skipChild: !1,
    inlineStylesheet: iB,
    maskInputOptions: iw === !0 ? {
      color: !0,
      date: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
      textarea: !0,
      select: !0,
      password: !0
    } : iw === !1 ? {
      password: !0
    } : iw,
    maskTextFn: iG,
    maskInputFn: ik,
    slimDOMOptions: iv === !0 || iv === "all" ? {
      script: !0,
      comment: !0,
      headFavicon: !0,
      headWhitespace: !0,
      headMetaDescKeywords: iv === "all",
      headMetaSocial: !0,
      headMetaRobots: !0,
      headMetaHttpEquiv: !0,
      headMetaAuthorship: !0,
      headMetaVerification: !0
    } : iv === !1 ? {} : iv,
    dataURLOptions: iT,
    inlineImages: io,
    recordCanvas: iQ,
    preserveWhiteSpace: iV,
    onSerialize: ia,
    onIframeLoad: iq,
    iframeLoadTimeout: iC,
    onStylesheetLoad: iJ,
    stylesheetLoadTimeout: iF,
    keepIframeSrcFn: iN === undefined ? function () {
      return !1;
    } : iN,
    newlyAddedElement: !1
  });
}
function L(ij, iz, iI = document) {
  let ib = {
    capture: !0,
    passive: !0
  };
  iI.addEventListener(ij, iz, ib);
  return () => iI.removeEventListener(ij, iz, ib);
}
var Te = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
var Ee = {
  map: {},
  getId() {
    console.error(Te);
    return -1;
  },
  getNode() {
    console.error(Te);
    return null;
  },
  removeNodeFromMap() {
    console.error(Te);
  },
  has() {
    console.error(Te);
    return !1;
  },
  reset() {
    console.error(Te);
  }
};
if (typeof window !== "undefined" && window.Proxy && window.Reflect) {
  Ee = new Proxy(Ee, {
    get(ij, iz, iI) {
      if (iz === "map") {
        console.error(Te);
      }
      return Reflect.get(ij, iz, iI);
    }
  });
}
function De(ij, iz, iI = {}) {
  let ib = null;
  let id = 0;
  return function (...iU) {
    let iY = Date.now();
    if (!id && iI.leading === false) {
      id = iY;
    }
    let iM = iz - (iY - id);
    let iP = this;
    if (iM <= 0 || iM > iz) {
      ib &&= (clearTimeout(ib), null);
      id = iY;
      ij.apply(iP, iU);
    } else if (!ib && iI.trailing !== false) {
      ib = setTimeout(() => {
        id = iI.leading === false ? 0 : Date.now();
        ib = null;
        ij.apply(iP, iU);
      }, iM);
    }
  };
}
function Oe(ij, iz, iI, ib, id = window) {
  let iU = id.Object.getOwnPropertyDescriptor(ij, iz);
  id.Object.defineProperty(ij, iz, ib ? iI : {
    set(iY) {
      setTimeout(() => {
        iI.set.call(this, iY);
      }, 0);
      if (iU && iU.set) {
        iU.set.call(this, iY);
      }
    }
  });
  return () => Oe(ij, iz, iU || {}, !0);
}
function ke(ij, iz, iI) {
  try {
    if (!(iz in ij)) {
      return () => {};
    }
    let ib = ij[iz];
    let id = iI(ib);
    if (typeof id == "function") {
      id.prototype = id.prototype || {};
      Object.defineProperties(id, {
        __rrweb_original__: {
          enumerable: false,
          value: ib
        }
      });
    }
    ij[iz] = id;
    return () => {
      ij[iz] = ib;
    };
  } catch {
    return () => {};
  }
}
function Ae() {
  return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight;
}
function je() {
  return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth;
}
function R(ij, iz, iI, ib) {
  if (!ij) {
    return !1;
  }
  let id = ij.nodeType === ij.ELEMENT_NODE ? ij : ij.parentElement;
  if (!id) {
    return !1;
  }
  if (typeof iz == "string") {
    if (id.classList.contains(iz) || ib && id.closest("." + iz) !== null) {
      return !0;
    }
  } else if (he(id, iz, ib)) {
    return !0;
  }
  return !!iI && (!!ij.matches(iI) || !!ib && id.closest(iI) !== null);
}
function z(ij, iz) {
  return iz.getId(ij) !== -1;
}
function Me(ij, iz) {
  return iz.getId(ij) === -2;
}
function Ne(ij, iz) {
  if (v(ij)) {
    return !1;
  }
  let iI = iz.getId(ij);
  if (iz.has(iI)) {
    if (ij.parentNode && ij.parentNode.nodeType === ij.DOCUMENT_NODE) {
      return false;
    } else if (ij.parentNode) {
      return Ne(ij.parentNode, iz);
    } else {
      return true;
    }
  } else {
    return true;
  }
}
function Pe(ij) {
  return !!ij.changedTouches;
}
function Fe(ij = window) {
  if ("NodeList" in ij && !ij.NodeList.prototype.forEach) {
    ij.NodeList.prototype.forEach = Array.prototype.forEach;
  }
  if ("DOMTokenList" in ij && !ij.DOMTokenList.prototype.forEach) {
    ij.DOMTokenList.prototype.forEach = Array.prototype.forEach;
  }
  Node.prototype.contains ||= (...iz) => {
    let iI = iz[0];
    if (!(0 in iz)) {
      throw TypeError("1 argument is required");
    }
    do {
      if (this === iI) {
        return true;
      }
    } while (iI &&= iI.parentNode);
    return false;
  };
}
function Ie(ij, iz) {
  return ij.nodeName === "IFRAME" && !!iz.getMeta(ij);
}
function Le(ij, iz) {
  return ij.nodeName === "LINK" && ij.nodeType === ij.ELEMENT_NODE && !!ij.getAttribute && ij.getAttribute("rel") === "stylesheet" && !!iz.getMeta(ij);
}
function Re(ij) {
  return !!ij?.shadowRoot;
}
var ze = class {
  constructor() {
    this.id = 1;
    this.styleIDMap = new WeakMap();
    this.idStyleMap = new Map();
  }
  getId(ij) {
    return this.styleIDMap.get(ij) ?? -1;
  }
  has(ij) {
    return this.styleIDMap.has(ij);
  }
  add(ij, iz) {
    if (this.has(ij)) {
      return this.getId(ij);
    }
    let iI;
    iI = iz === undefined ? this.id++ : iz;
    this.styleIDMap.set(ij, iI);
    this.idStyleMap.set(iI, ij);
    return iI;
  }
  getStyle(ij) {
    return this.idStyleMap.get(ij) || null;
  }
  reset() {
    this.styleIDMap = new WeakMap();
    this.idStyleMap = new Map();
    this.id = 1;
  }
  generateId() {
    return this.id++;
  }
};
var B = (ij => {
  ij[ij.DomContentLoaded = 0] = "DomContentLoaded";
  ij[ij.Load = 1] = "Load";
  ij[ij.FullSnapshot = 2] = "FullSnapshot";
  ij[ij.IncrementalSnapshot = 3] = "IncrementalSnapshot";
  ij[ij.Meta = 4] = "Meta";
  ij[ij.Custom = 5] = "Custom";
  ij[ij.Plugin = 6] = "Plugin";
  return ij;
})(B || {});
var V = (ij => {
  ij[ij.Mutation = 0] = "Mutation";
  ij[ij.MouseMove = 1] = "MouseMove";
  ij[ij.MouseInteraction = 2] = "MouseInteraction";
  ij[ij.Scroll = 3] = "Scroll";
  ij[ij.ViewportResize = 4] = "ViewportResize";
  ij[ij.Input = 5] = "Input";
  ij[ij.TouchMove = 6] = "TouchMove";
  ij[ij.MediaInteraction = 7] = "MediaInteraction";
  ij[ij.StyleSheetRule = 8] = "StyleSheetRule";
  ij[ij.CanvasMutation = 9] = "CanvasMutation";
  ij[ij.Font = 10] = "Font";
  ij[ij.Log = 11] = "Log";
  ij[ij.Drag = 12] = "Drag";
  ij[ij.StyleDeclaration = 13] = "StyleDeclaration";
  ij[ij.Selection = 14] = "Selection";
  ij[ij.AdoptedStyleSheet = 15] = "AdoptedStyleSheet";
  return ij;
})(V || {});
var Be = (ij => {
  ij[ij.MouseUp = 0] = "MouseUp";
  ij[ij.MouseDown = 1] = "MouseDown";
  ij[ij.Click = 2] = "Click";
  ij[ij.ContextMenu = 3] = "ContextMenu";
  ij[ij.DblClick = 4] = "DblClick";
  ij[ij.Focus = 5] = "Focus";
  ij[ij.Blur = 6] = "Blur";
  ij[ij.TouchStart = 7] = "TouchStart";
  ij[ij.TouchMove_Departed = 8] = "TouchMove_Departed";
  ij[ij.TouchEnd = 9] = "TouchEnd";
  ij[ij.TouchCancel = 10] = "TouchCancel";
  return ij;
})(Be || {});
var Ve = (ij => {
  ij[ij["2D"] = 0] = "2D";
  ij[ij.WebGL = 1] = "WebGL";
  ij[ij.WebGL2 = 2] = "WebGL2";
  return ij;
})(Ve || {});
function He(ij) {
  return "__ln" in ij;
}
var Ue = class {
  constructor() {
    this.length = 0;
    this.head = null;
  }
  get(ij) {
    if (ij >= this.length) {
      throw Error("Position outside of list range");
    }
    let iz = this.head;
    for (let iI = 0; iI < ij; iI++) {
      iz = iz?.next || null;
    }
    return iz;
  }
  addNode(ij) {
    let iz = {
      value: ij,
      previous: null,
      next: null
    };
    ij.__ln = iz;
    if (ij.previousSibling && He(ij.previousSibling)) {
      let iI = ij.previousSibling.__ln.next;
      iz.next = iI;
      iz.previous = ij.previousSibling.__ln;
      ij.previousSibling.__ln.next = iz;
      if (iI) {
        iI.previous = iz;
      }
    } else if (ij.nextSibling && He(ij.nextSibling) && ij.nextSibling.__ln.previous) {
      let ib = ij.nextSibling.__ln.previous;
      iz.previous = ib;
      iz.next = ij.nextSibling.__ln;
      ij.nextSibling.__ln.previous = iz;
      if (ib) {
        ib.next = iz;
      }
    } else {
      if (this.head) {
        this.head.previous = iz;
      }
      iz.next = this.head;
      this.head = iz;
    }
    this.length++;
  }
  removeNode(ij) {
    let iz = ij.__ln;
    if (this.head) {
      if (iz.previous) {
        iz.previous.next = iz.next;
        if (iz.next) {
          iz.next.previous = iz.previous;
        }
      } else {
        this.head = iz.next;
        if (this.head) {
          this.head.previous = null;
        }
      }
      if (ij.__ln) {
        delete ij.__ln;
      }
      this.length--;
    }
  }
};
var We = (ij, iz) => ij + "@" + iz;
var Ge = class {
  constructor() {
    this.frozen = !1;
    this.locked = !1;
    this.texts = [];
    this.attributes = [];
    this.removes = [];
    this.mapRemoves = [];
    this.movedMap = {};
    this.addedSet = new Set();
    this.movedSet = new Set();
    this.droppedSet = new Set();
    this.processMutations = ij => {
      ij.forEach(this.processMutation);
      this.emit();
    };
    this.emit = () => {
      if (this.frozen || this.locked) {
        return;
      }
      let ij = [];
      let iz = new Ue();
      let iI = iY => {
        let iM = iY;
        let iP = -2;
        while (iP === -2) {
          iM &&= iM.nextSibling;
          iP = iM && this.mirror.getId(iM);
        }
        return iP;
      };
      let ib = iY => {
        let iM = null;
        if (iY.getRootNode?.call(iY)?.nodeType === Node.DOCUMENT_FRAGMENT_NODE && iY.getRootNode().host) {
          iM = iY.getRootNode().host;
        }
        let iP = iM;
        while (iP?.getRootNode?.call(iP)?.nodeType === Node.DOCUMENT_FRAGMENT_NODE && iP.getRootNode().host) {
          iP = iP.getRootNode().host;
        }
        let ih = !this.doc.contains(iY) && (!iP || !this.doc.contains(iP));
        if (!iY.parentNode || ih) {
          return;
        }
        let iH = v(iY.parentNode) ? this.mirror.getId(iM) : this.mirror.getId(iY.parentNode);
        let is = iI(iY);
        if (iH === -1 || is === -1) {
          return iz.addNode(iY);
        }
        let iL = I(iY, {
          doc: this.doc,
          mirror: this.mirror,
          blockClass: this.blockClass,
          blockSelector: this.blockSelector,
          maskTextClass: this.maskTextClass,
          maskTextSelector: this.maskTextSelector,
          skipChild: !0,
          newlyAddedElement: !0,
          inlineStylesheet: this.inlineStylesheet,
          maskInputOptions: this.maskInputOptions,
          maskTextFn: this.maskTextFn,
          maskInputFn: this.maskInputFn,
          slimDOMOptions: this.slimDOMOptions,
          dataURLOptions: this.dataURLOptions,
          recordCanvas: this.recordCanvas,
          inlineImages: this.inlineImages,
          onSerialize: il => {
            if (Ie(il, this.mirror)) {
              this.iframeManager.addIframe(il);
            }
            if (Le(il, this.mirror)) {
              this.stylesheetManager.trackLinkElement(il);
            }
            if (Re(iY)) {
              this.shadowDomManager.addShadowRoot(iY.shadowRoot, this.doc);
            }
          },
          onIframeLoad: (il, iB) => {
            this.iframeManager.attachIframe(il, iB);
            this.shadowDomManager.observeAttachShadow(il);
          },
          onStylesheetLoad: (il, iB) => {
            this.stylesheetManager.attachLinkElement(il, iB);
          }
        });
        if (iL) {
          ij.push({
            parentId: iH,
            nextId: is,
            node: iL
          });
        }
      };
      while (this.mapRemoves.length) {
        this.mirror.removeNodeFromMap(this.mapRemoves.shift());
      }
      for (let iY of Array.from(this.movedSet.values())) {
        if (!qe(this.removes, iY, this.mirror) || !!this.movedSet.has(iY.parentNode)) {
          ib(iY);
        }
      }
      for (let iM of Array.from(this.addedSet.values())) {
        if (!Ye(this.droppedSet, iM) && !qe(this.removes, iM, this.mirror) || Ye(this.movedSet, iM)) {
          ib(iM);
        } else {
          this.droppedSet.add(iM);
        }
      }
      let id = null;
      while (iz.length) {
        let iP = null;
        if (id) {
          let ih = this.mirror.getId(id.value.parentNode);
          let iH = iI(id.value);
          if (ih !== -1 && iH !== -1) {
            iP = id;
          }
        }
        if (!iP) {
          for (let is = iz.length - 1; is >= 0; is--) {
            let iL = iz.get(is);
            if (iL) {
              let il = this.mirror.getId(iL.value.parentNode);
              if (iI(iL.value) === -1) {
                continue;
              }
              if (il !== -1) {
                iP = iL;
                break;
              } else {
                let iB = iL.value;
                if (iB.parentNode && iB.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  let iE = iB.parentNode.host;
                  if (this.mirror.getId(iE) !== -1) {
                    iP = iL;
                    break;
                  }
                }
              }
            }
          }
        }
        if (!iP) {
          while (iz.head) {
            iz.removeNode(iz.head.value);
          }
          break;
        }
        id = iP.previous;
        iz.removeNode(iP.value);
        ib(iP.value);
      }
      let iU = {
        texts: this.texts.map(io => ({
          id: this.mirror.getId(io.node),
          value: io.value
        })).filter(io => this.mirror.has(io.id)),
        attributes: this.attributes.map(io => ({
          id: this.mirror.getId(io.node),
          attributes: io.attributes
        })).filter(io => this.mirror.has(io.id)),
        removes: this.removes,
        adds: ij
      };
      if (!!iU.texts.length || !!iU.attributes.length || !!iU.removes.length || !!iU.adds.length) {
        this.texts = [];
        this.attributes = [];
        this.removes = [];
        this.addedSet = new Set();
        this.movedSet = new Set();
        this.droppedSet = new Set();
        this.movedMap = {};
        this.mutationCb(iU);
      }
    };
    this.processMutation = ij => {
      if (!Me(ij.target, this.mirror)) {
        switch (ij.type) {
          case "characterData":
            {
              let iz = ij.target.textContent;
              if (!R(ij.target, this.blockClass, this.blockSelector, false) && iz !== ij.oldValue) {
                this.texts.push({
                  value: ge(ij.target, this.maskTextClass, this.maskTextSelector) && iz ? this.maskTextFn ? this.maskTextFn(iz) : iz.replace(/[\S]/g, "*") : iz,
                  node: ij.target
                });
              }
              break;
            }
          case "attributes":
            {
              let iI = ij.target;
              let ib = ij.target.getAttribute(ij.attributeName);
              if (ij.attributeName === "value") {
                ib = w({
                  maskInputOptions: this.maskInputOptions,
                  tagName: ij.target.tagName,
                  type: ij.target.getAttribute("type"),
                  value: ib,
                  maskInputFn: this.maskInputFn
                });
              }
              if (R(ij.target, this.blockClass, this.blockSelector, !1) || ib === ij.oldValue) {
                return;
              }
              let id = this.attributes.find(iU => iU.node === ij.target);
              if (iI.tagName === "IFRAME" && ij.attributeName === "src" && !this.keepIframeSrcFn(ib)) {
                if (!iI.contentDocument) {
                  ij.attributeName = "rr_src";
                } else {
                  return;
                }
              }
              if (!id) {
                id = {
                  node: ij.target,
                  attributes: {}
                };
                this.attributes.push(id);
              }
              if (ij.attributeName === "style") {
                let iU = this.doc.createElement("span");
                if (ij.oldValue) {
                  iU.setAttribute("style", ij.oldValue);
                }
                if (id.attributes.style === undefined || id.attributes.style === null) {
                  id.attributes.style = {};
                }
                let iY = id.attributes.style;
                for (let iM of Array.from(iI.style)) {
                  let iP = iI.style.getPropertyValue(iM);
                  let ih = iI.style.getPropertyPriority(iM);
                  if (iP !== iU.style.getPropertyValue(iM) || ih !== iU.style.getPropertyPriority(iM)) {
                    if (ih === "") {
                      iY[iM] = iP;
                    } else {
                      iY[iM] = [iP, ih];
                    }
                  }
                }
                for (let iH of Array.from(iU.style)) {
                  if (iI.style.getPropertyValue(iH) === "") {
                    iY[iH] = false;
                  }
                }
              } else {
                id.attributes[ij.attributeName] = pe(this.doc, iI.tagName, ij.attributeName, ib);
              }
              break;
            }
          case "childList":
            if (R(ij.target, this.blockClass, this.blockSelector, !0)) {
              return;
            }
            ij.addedNodes.forEach(is => this.genAdds(is, ij.target));
            ij.removedNodes.forEach(is => {
              let iL = this.mirror.getId(is);
              let il = v(ij.target) ? this.mirror.getId(ij.target.host) : this.mirror.getId(ij.target);
              if (!R(ij.target, this.blockClass, this.blockSelector, false) && !Me(is, this.mirror) && !!z(is, this.mirror)) {
                if (this.addedSet.has(is)) {
                  Ke(this.addedSet, is);
                  this.droppedSet.add(is);
                } else if ((!this.addedSet.has(ij.target) || iL !== -1) && !Ne(ij.target, this.mirror)) {
                  if (this.movedSet.has(is) && this.movedMap[We(iL, il)]) {
                    Ke(this.movedSet, is);
                  } else {
                    this.removes.push({
                      parentId: il,
                      id: iL,
                      isShadow: v(ij.target) && y(ij.target) ? true : undefined
                    });
                  }
                }
                this.mapRemoves.push(is);
              }
            });
            break;
        }
      }
    };
    this.genAdds = (ij, iz) => {
      if (this.mirror.hasNode(ij)) {
        if (Me(ij, this.mirror)) {
          return;
        }
        this.movedSet.add(ij);
        let iI = null;
        if (iz && this.mirror.hasNode(iz)) {
          iI = this.mirror.getId(iz);
        }
        if (iI && iI !== -1) {
          this.movedMap[We(this.mirror.getId(ij), iI)] = true;
        }
      } else {
        this.addedSet.add(ij);
        this.droppedSet.delete(ij);
      }
      if (!R(ij, this.blockClass, this.blockSelector, false)) {
        ij.childNodes.forEach(ib => this.genAdds(ib));
      }
    };
  }
  init(ij) {
    ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager"].forEach(iz => {
      this[iz] = ij[iz];
    });
  }
  freeze() {
    this.frozen = !0;
    this.canvasManager.freeze();
  }
  unfreeze() {
    this.frozen = !1;
    this.canvasManager.unfreeze();
    this.emit();
  }
  isFrozen() {
    return this.frozen;
  }
  lock() {
    this.locked = !0;
    this.canvasManager.lock();
  }
  unlock() {
    this.locked = !1;
    this.canvasManager.unlock();
    this.emit();
  }
  reset() {
    this.shadowDomManager.reset();
    this.canvasManager.reset();
  }
};
function Ke(ij, iz) {
  ij.delete(iz);
  iz.childNodes.forEach(iI => Ke(ij, iI));
}
function qe(ij, iz, iI) {
  if (ij.length === 0) {
    return false;
  } else {
    return Je(ij, iz, iI);
  }
}
function Je(ij, iz, iI) {
  let {
    parentNode: ib
  } = iz;
  if (!ib) {
    return !1;
  }
  let id = iI.getId(ib);
  if (ij.some(iU => iU.id === id)) {
    return true;
  } else {
    return Je(ij, ib, iI);
  }
}
function Ye(ij, iz) {
  if (ij.size === 0) {
    return false;
  } else {
    return Xe(ij, iz);
  }
}
function Xe(ij, iz) {
  let {
    parentNode: iI
  } = iz;
  if (iI) {
    if (ij.has(iI)) {
      return true;
    } else {
      return Xe(ij, iI);
    }
  } else {
    return false;
  }
}
var Ze = [];
var Qe = typeof CSSGroupingRule !== "undefined";
var $e = typeof CSSMediaRule !== "undefined";
var et = typeof CSSSupportsRule !== "undefined";
var tt = typeof CSSConditionRule !== "undefined";
function nt(ij) {
  try {
    if ("composedPath" in ij) {
      let iz = ij.composedPath();
      if (iz.length) {
        return iz[0];
      }
    } else if ("path" in ij && ij.path.length) {
      return ij.path[0];
    }
    return ij.target;
  } catch {
    return ij.target;
  }
}
function rt(ij, iz) {
  var iI;
  let ib = new Ge();
  Ze.push(ib);
  ib.init(ij);
  let id = window.MutationObserver || window.__rrMutationObserver;
  let iU = (iI = window == null ? undefined : window.Zone)?.__symbol__?.call(iI, "MutationObserver");
  if (iU && window[iU]) {
    id = window[iU];
  }
  let iY = new id(ib.processMutations.bind(ib));
  iY.observe(iz, {
    attributes: !0,
    attributeOldValue: !0,
    characterData: !0,
    characterDataOldValue: !0,
    childList: !0,
    subtree: !0
  });
  return iY;
}
function it({
  mousemoveCb: ij,
  sampling: iz,
  doc: iI,
  mirror: ib
}) {
  if (iz.mousemove === !1) {
    return () => {};
  }
  let id = typeof iz.mousemove == "number" ? iz.mousemove : 50;
  let iU = typeof iz.mousemoveCallback == "number" ? iz.mousemoveCallback : 500;
  let iY = [];
  let iM;
  let iP = De(is => {
    let iL = Date.now() - iM;
    ij(iY.map(il => {
      il.timeOffset -= iL;
      return il;
    }), is);
    iY = [];
    iM = null;
  }, iU);
  let ih = De(is => {
    let iL = nt(is);
    let {
      clientX: il,
      clientY: iB
    } = Pe(is) ? is.changedTouches[0] : is;
    iM ||= Date.now();
    iY.push({
      x: il,
      y: iB,
      id: ib.getId(iL),
      timeOffset: Date.now() - iM
    });
    iP(typeof DragEvent !== "undefined" && is instanceof DragEvent ? V.Drag : is instanceof MouseEvent ? V.MouseMove : V.TouchMove);
  }, id, {
    trailing: !1
  });
  let iH = [L("mousemove", ih, iI), L("touchmove", ih, iI), L("drag", ih, iI)];
  return () => {
    iH.forEach(is => is());
  };
}
function at({
  mouseInteractionCb: ij,
  doc: iz,
  mirror: iI,
  blockClass: ib,
  blockSelector: id,
  sampling: iU
}) {
  if (iU.mouseInteraction === !1) {
    return () => {};
  }
  let iY = iU.mouseInteraction === !0 || iU.mouseInteraction === undefined ? {} : iU.mouseInteraction;
  let iM = [];
  let iP = ih => iH => {
    let is = nt(iH);
    if (R(is, ib, id, !0)) {
      return;
    }
    let iL = Pe(iH) ? iH.changedTouches[0] : iH;
    if (!iL) {
      return;
    }
    let il = iI.getId(is);
    let {
      clientX: iB,
      clientY: iE
    } = iL;
    ij({
      type: Be[ih],
      id: il,
      x: iB,
      y: iE
    });
  };
  Object.keys(Be).filter(ih => Number.isNaN(Number(ih)) && !ih.endsWith("_Departed") && iY[ih] !== !1).forEach(ih => {
    let iH = ih.toLowerCase();
    let is = iP(ih);
    iM.push(L(iH, is, iz));
  });
  return () => {
    iM.forEach(ih => ih());
  };
}
function ot({
  scrollCb: ij,
  doc: iz,
  mirror: iI,
  blockClass: ib,
  blockSelector: id,
  sampling: iU
}) {
  return L("scroll", De(iY => {
    let iM = nt(iY);
    if (!iM || R(iM, ib, id, !0)) {
      return;
    }
    let iP = iI.getId(iM);
    if (iM === iz) {
      let ih = iz.scrollingElement || iz.documentElement;
      ij({
        id: iP,
        x: ih.scrollLeft,
        y: ih.scrollTop
      });
    } else {
      ij({
        id: iP,
        x: iM.scrollLeft,
        y: iM.scrollTop
      });
    }
  }, iU.scroll || 100), iz);
}
function st({
  viewportResizeCb: ij
}) {
  let iz = -1;
  let iI = -1;
  return L("resize", De(() => {
    let ib = Ae();
    let id = je();
    if (iz !== ib || iI !== id) {
      ij({
        width: Number(id),
        height: Number(ib)
      });
      iz = ib;
      iI = id;
    }
  }, 200), window);
}
function ct(ij, iz) {
  let iI = Object.assign({}, ij);
  if (!iz) {
    delete iI.userTriggered;
  }
  return iI;
}
var lt = ["INPUT", "TEXTAREA", "SELECT"];
var ut = new WeakMap();
function dt({
  inputCb: ij,
  doc: iz,
  mirror: iI,
  blockClass: ib,
  blockSelector: id,
  ignoreClass: iU,
  maskInputOptions: iY,
  maskInputFn: iM,
  sampling: iP,
  userTriggeredOnInput: ih
}) {
  function iH(io) {
    let ic = nt(io);
    let iQ = io.isTrusted;
    if (ic && ic.tagName === "OPTION") {
      ic = ic.parentElement;
    }
    if (!ic || !ic.tagName || lt.indexOf(ic.tagName) < 0 || R(ic, ib, id, !0)) {
      return;
    }
    let iD = ic.type;
    if (ic.classList.contains(iU)) {
      return;
    }
    let iw = ic.value;
    let iG = !1;
    if (iD === "radio" || iD === "checkbox") {
      iG = ic.checked;
    } else if (iY[ic.tagName.toLowerCase()] || iY[iD]) {
      iw = w({
        maskInputOptions: iY,
        tagName: ic.tagName,
        type: iD,
        value: iw,
        maskInputFn: iM
      });
    }
    is(ic, ct({
      text: iw,
      isChecked: iG,
      userTriggered: iQ
    }, ih));
    let ik = ic.name;
    if (iD === "radio" && ik && iG) {
      iz.querySelectorAll("input[type=\"radio\"][name=\"" + ik + "\"]").forEach(iX => {
        if (iX !== ic) {
          is(iX, ct({
            text: iX.value,
            isChecked: !iG,
            userTriggered: false
          }, ih));
        }
      });
    }
  }
  function is(io, ic) {
    let iQ = ut.get(io);
    if (!iQ || iQ.text !== ic.text || iQ.isChecked !== ic.isChecked) {
      ut.set(io, ic);
      let iD = iI.getId(io);
      ij(Object.assign(Object.assign({}, ic), {
        id: iD
      }));
    }
  }
  let iL = (iP.input === "last" ? ["change"] : ["input", "change"]).map(io => L(io, iH, iz));
  let il = iz.defaultView;
  if (!il) {
    return () => {
      iL.forEach(io => io());
    };
  }
  let iB = il.Object.getOwnPropertyDescriptor(il.HTMLInputElement.prototype, "value");
  let iE = [[il.HTMLInputElement.prototype, "value"], [il.HTMLInputElement.prototype, "checked"], [il.HTMLSelectElement.prototype, "value"], [il.HTMLTextAreaElement.prototype, "value"], [il.HTMLSelectElement.prototype, "selectedIndex"], [il.HTMLOptionElement.prototype, "selected"]];
  if (iB && iB.set) {
    iL.push(...iE.map(io => Oe(io[0], io[1], {
      set() {
        iH({
          target: this
        });
      }
    }, false, il)));
  }
  return () => {
    iL.forEach(io => io());
  };
}
function ft(ij) {
  let iz = [];
  function iI(ib, id) {
    if (Qe && ib.parentRule instanceof CSSGroupingRule || $e && ib.parentRule instanceof CSSMediaRule || et && ib.parentRule instanceof CSSSupportsRule || tt && ib.parentRule instanceof CSSConditionRule) {
      let iU = Array.from(ib.parentRule.cssRules).indexOf(ib);
      id.unshift(iU);
    } else if (ib.parentStyleSheet) {
      let iY = Array.from(ib.parentStyleSheet.cssRules).indexOf(ib);
      id.unshift(iY);
    }
    return id;
  }
  return iI(ij, iz);
}
function pt(ij, iz, iI) {
  let ib;
  let id;
  if (ij) {
    if (ij.ownerNode) {
      ib = iz.getId(ij.ownerNode);
    } else {
      id = iI.getId(ij);
    }
    return {
      styleId: id,
      id: ib
    };
  } else {
    return {};
  }
}
function mt({
  styleSheetRuleCb: ij,
  mirror: iz,
  stylesheetManager: iI
}, {
  win: ib
}) {
  let id = ib.CSSStyleSheet.prototype.insertRule;
  ib.CSSStyleSheet.prototype.insertRule = function (iH, is) {
    let {
      id: iL,
      styleId: il
    } = pt(this, iz, iI.styleMirror);
    if (iL && iL !== -1 || il && il !== -1) {
      ij({
        id: iL,
        styleId: il,
        adds: [{
          rule: iH,
          index: is
        }]
      });
    }
    return id.apply(this, [iH, is]);
  };
  let iU = ib.CSSStyleSheet.prototype.deleteRule;
  ib.CSSStyleSheet.prototype.deleteRule = function (iH) {
    let {
      id: is,
      styleId: iL
    } = pt(this, iz, iI.styleMirror);
    if (is && is !== -1 || iL && iL !== -1) {
      ij({
        id: is,
        styleId: iL,
        removes: [{
          index: iH
        }]
      });
    }
    return iU.apply(this, [iH]);
  };
  let iY;
  if (ib.CSSStyleSheet.prototype.replace) {
    iY = ib.CSSStyleSheet.prototype.replace;
    ib.CSSStyleSheet.prototype.replace = function (iH) {
      let {
        id: is,
        styleId: iL
      } = pt(this, iz, iI.styleMirror);
      if (is && is !== -1 || iL && iL !== -1) {
        ij({
          id: is,
          styleId: iL,
          replace: iH
        });
      }
      return iY.apply(this, [iH]);
    };
  }
  let iM;
  if (ib.CSSStyleSheet.prototype.replaceSync) {
    iM = ib.CSSStyleSheet.prototype.replaceSync;
    ib.CSSStyleSheet.prototype.replaceSync = function (iH) {
      let {
        id: is,
        styleId: iL
      } = pt(this, iz, iI.styleMirror);
      if (is && is !== -1 || iL && iL !== -1) {
        ij({
          id: is,
          styleId: iL,
          replaceSync: iH
        });
      }
      return iM.apply(this, [iH]);
    };
  }
  let iP = {};
  if (Qe) {
    iP.CSSGroupingRule = ib.CSSGroupingRule;
  } else {
    if ($e) {
      iP.CSSMediaRule = ib.CSSMediaRule;
    }
    if (tt) {
      iP.CSSConditionRule = ib.CSSConditionRule;
    }
    if (et) {
      iP.CSSSupportsRule = ib.CSSSupportsRule;
    }
  }
  let ih = {};
  Object.entries(iP).forEach(([iH, is]) => {
    ih[iH] = {
      insertRule: is.prototype.insertRule,
      deleteRule: is.prototype.deleteRule
    };
    is.prototype.insertRule = function (iL, il) {
      let {
        id: iB,
        styleId: iE
      } = pt(this.parentStyleSheet, iz, iI.styleMirror);
      if (iB && iB !== -1 || iE && iE !== -1) {
        ij({
          id: iB,
          styleId: iE,
          adds: [{
            rule: iL,
            index: [...ft(this), il || 0]
          }]
        });
      }
      return ih[iH].insertRule.apply(this, [iL, il]);
    };
    is.prototype.deleteRule = function (iL) {
      let {
        id: il,
        styleId: iB
      } = pt(this.parentStyleSheet, iz, iI.styleMirror);
      if (il && il !== -1 || iB && iB !== -1) {
        ij({
          id: il,
          styleId: iB,
          removes: [{
            index: [...ft(this), iL]
          }]
        });
      }
      return ih[iH].deleteRule.apply(this, [iL]);
    };
  });
  return () => {
    ib.CSSStyleSheet.prototype.insertRule = id;
    ib.CSSStyleSheet.prototype.deleteRule = iU;
    if (iY) {
      ib.CSSStyleSheet.prototype.replace = iY;
    }
    if (iM) {
      ib.CSSStyleSheet.prototype.replaceSync = iM;
    }
    Object.entries(iP).forEach(([iH, is]) => {
      is.prototype.insertRule = ih[iH].insertRule;
      is.prototype.deleteRule = ih[iH].deleteRule;
    });
  };
}
function ht({
  mirror: ij,
  stylesheetManager: iz
}, iI) {
  let ib = null;
  ib = iI.nodeName === "#document" ? ij.getId(iI) : ij.getId(iI.host);
  let id = iI.nodeName === "#document" ? iI.defaultView?.Document : iI.ownerDocument?.defaultView?.ShadowRoot;
  let iU = Object.getOwnPropertyDescriptor(id?.prototype, "adoptedStyleSheets");
  if (ib === null || ib === -1 || !id || !iU) {
    return () => {};
  } else {
    Object.defineProperty(iI, "adoptedStyleSheets", {
      configurable: iU.configurable,
      enumerable: iU.enumerable,
      get() {
        return iU.get?.call(this);
      },
      set(iY) {
        let iM = iU.set?.call(this, iY);
        if (ib !== null && ib !== -1) {
          try {
            iz.adoptStyleSheets(iY, ib);
          } catch {}
        }
        return iM;
      }
    });
    return () => {
      Object.defineProperty(iI, "adoptedStyleSheets", {
        configurable: iU.configurable,
        enumerable: iU.enumerable,
        get: iU.get,
        set: iU.set
      });
    };
  }
}
function gt({
  styleDeclarationCb: ij,
  mirror: iz,
  ignoreCSSAttributes: iI,
  stylesheetManager: ib
}, {
  win: id
}) {
  let iU = id.CSSStyleDeclaration.prototype.setProperty;
  id.CSSStyleDeclaration.prototype.setProperty = function (iM, iP, ih) {
    if (iI.has(iM)) {
      return iU.apply(this, [iM, iP, ih]);
    }
    let {
      id: iH,
      styleId: is
    } = pt(this.parentRule?.parentStyleSheet, iz, ib.styleMirror);
    if (iH && iH !== -1 || is && is !== -1) {
      ij({
        id: iH,
        styleId: is,
        set: {
          property: iM,
          value: iP,
          priority: ih
        },
        index: ft(this.parentRule)
      });
    }
    return iU.apply(this, [iM, iP, ih]);
  };
  let iY = id.CSSStyleDeclaration.prototype.removeProperty;
  id.CSSStyleDeclaration.prototype.removeProperty = function (iM) {
    if (iI.has(iM)) {
      return iY.apply(this, [iM]);
    }
    let {
      id: iP,
      styleId: ih
    } = pt(this.parentRule?.parentStyleSheet, iz, ib.styleMirror);
    if (iP && iP !== -1 || ih && ih !== -1) {
      ij({
        id: iP,
        styleId: ih,
        remove: {
          property: iM
        },
        index: ft(this.parentRule)
      });
    }
    return iY.apply(this, [iM]);
  };
  return () => {
    id.CSSStyleDeclaration.prototype.setProperty = iU;
    id.CSSStyleDeclaration.prototype.removeProperty = iY;
  };
}
function _t({
  mediaInteractionCb: ij,
  blockClass: iz,
  blockSelector: iI,
  mirror: ib,
  sampling: id
}) {
  let iU = iM => De(iP => {
    let ih = nt(iP);
    if (!ih || R(ih, iz, iI, !0)) {
      return;
    }
    let {
      currentTime: iH,
      volume: is,
      muted: iL,
      playbackRate: il
    } = ih;
    ij({
      type: iM,
      id: ib.getId(ih),
      currentTime: iH,
      volume: is,
      muted: iL,
      playbackRate: il
    });
  }, id.media || 500);
  let iY = [L("play", iU(0)), L("pause", iU(1)), L("seeked", iU(2)), L("volumechange", iU(3)), L("ratechange", iU(4))];
  return () => {
    iY.forEach(iM => iM());
  };
}
function vt({
  fontCb: ij,
  doc: iz
}) {
  let iI = iz.defaultView;
  if (!iI) {
    return () => {};
  }
  let ib = [];
  let id = new WeakMap();
  let iU = iI.FontFace;
  iI.FontFace = function (iM, iP, ih) {
    let iH = new iU(iM, iP, ih);
    id.set(iH, {
      family: iM,
      buffer: typeof iP != "string",
      descriptors: ih,
      fontSource: typeof iP == "string" ? iP : JSON.stringify(Array.from(new Uint8Array(iP)))
    });
    return iH;
  };
  let iY = ke(iz.fonts, "add", function (iM) {
    return function (iP) {
      setTimeout(() => {
        let ih = id.get(iP);
        if (ih) {
          ij(ih);
          id.delete(iP);
        }
      }, 0);
      return iM.apply(this, [iP]);
    };
  });
  ib.push(() => {
    iI.FontFace = iU;
  });
  ib.push(iY);
  return () => {
    ib.forEach(iM => iM());
  };
}
function yt(ij) {
  let {
    doc: iz,
    mirror: iI,
    blockClass: ib,
    blockSelector: id,
    selectionCb: iU
  } = ij;
  let iY = !0;
  let iM = () => {
    let iP = iz.getSelection();
    if (!iP || iY && iP?.isCollapsed) {
      return;
    }
    iY = iP.isCollapsed || !1;
    let ih = [];
    let iH = iP.rangeCount || 0;
    for (let is = 0; is < iH; is++) {
      let {
        startContainer: iL,
        startOffset: il,
        endContainer: iB,
        endOffset: iE
      } = iP.getRangeAt(is);
      if (!R(iL, ib, id, true) && !R(iB, ib, id, true)) {
        ih.push({
          start: iI.getId(iL),
          startOffset: il,
          end: iI.getId(iB),
          endOffset: iE
        });
      }
    }
    iU({
      ranges: ih
    });
  };
  iM();
  return L("selectionchange", iM);
}
function H(ij, iz) {
  let {
    mutationCb: iI,
    mousemoveCb: ib,
    mouseInteractionCb: id,
    scrollCb: iU,
    viewportResizeCb: iY,
    inputCb: iM,
    mediaInteractionCb: iP,
    styleSheetRuleCb: ih,
    styleDeclarationCb: iH,
    canvasMutationCb: is,
    fontCb: iL,
    selectionCb: il
  } = ij;
  ij.mutationCb = (...iB) => {
    if (iz.mutation) {
      iz.mutation(...iB);
    }
    iI(...iB);
  };
  ij.mousemoveCb = (...iB) => {
    if (iz.mousemove) {
      iz.mousemove(...iB);
    }
    ib(...iB);
  };
  ij.mouseInteractionCb = (...iB) => {
    if (iz.mouseInteraction) {
      iz.mouseInteraction(...iB);
    }
    id(...iB);
  };
  ij.scrollCb = (...iB) => {
    if (iz.scroll) {
      iz.scroll(...iB);
    }
    iU(...iB);
  };
  ij.viewportResizeCb = (...iB) => {
    if (iz.viewportResize) {
      iz.viewportResize(...iB);
    }
    iY(...iB);
  };
  ij.inputCb = (...iB) => {
    if (iz.input) {
      iz.input(...iB);
    }
    iM(...iB);
  };
  ij.mediaInteractionCb = (...iB) => {
    if (iz.mediaInteaction) {
      iz.mediaInteaction(...iB);
    }
    iP(...iB);
  };
  ij.styleSheetRuleCb = (...iB) => {
    if (iz.styleSheetRule) {
      iz.styleSheetRule(...iB);
    }
    ih(...iB);
  };
  ij.styleDeclarationCb = (...iB) => {
    if (iz.styleDeclaration) {
      iz.styleDeclaration(...iB);
    }
    iH(...iB);
  };
  ij.canvasMutationCb = (...iB) => {
    if (iz.canvasMutation) {
      iz.canvasMutation(...iB);
    }
    is(...iB);
  };
  ij.fontCb = (...iB) => {
    if (iz.font) {
      iz.font(...iB);
    }
    iL(...iB);
  };
  ij.selectionCb = (...iB) => {
    if (iz.selection) {
      iz.selection(...iB);
    }
    il(...iB);
  };
}
function bt(ij, iz = {}) {
  let iI = ij.doc.defaultView;
  if (!iI) {
    return () => {};
  }
  H(ij, iz);
  let ib = rt(ij, ij.doc);
  let id = it(ij);
  let iU = at(ij);
  let iY = ot(ij);
  let iM = st(ij);
  let iP = dt(ij);
  let ih = _t(ij);
  let iH = mt(ij, {
    win: iI
  });
  let is = ht(ij, ij.doc);
  let iL = gt(ij, {
    win: iI
  });
  let il = ij.collectFonts ? vt(ij) : () => {};
  let iB = yt(ij);
  let iE = [];
  for (let io of ij.plugins) {
    iE.push(io.observer(io.callback, iI, io.options));
  }
  return () => {
    Ze.forEach(ic => ic.reset());
    ib.disconnect();
    id();
    iU();
    iY();
    iM();
    iP();
    ih();
    iH();
    is();
    iL();
    il();
    iB();
    iE.forEach(ic => ic());
  };
}
var xt = class {
  constructor(ij) {
    this.generateIdFn = ij;
    this.iframeIdToRemoteIdMap = new WeakMap();
    this.iframeRemoteIdToIdMap = new WeakMap();
  }
  getId(ij, iz, iI, ib) {
    let id = iI || this.getIdToRemoteIdMap(ij);
    let iU = ib || this.getRemoteIdToIdMap(ij);
    let iY = id.get(iz);
    if (!iY) {
      iY = this.generateIdFn();
      id.set(iz, iY);
      iU.set(iY, iz);
    }
    return iY;
  }
  getIds(ij, iz) {
    let iI = this.getIdToRemoteIdMap(ij);
    let ib = this.getRemoteIdToIdMap(ij);
    return iz.map(id => this.getId(ij, id, iI, ib));
  }
  getRemoteId(ij, iz, iI) {
    let ib = iI || this.getRemoteIdToIdMap(ij);
    if (typeof iz == "number") {
      return ib.get(iz) || -1;
    } else {
      return iz;
    }
  }
  getRemoteIds(ij, iz) {
    let iI = this.getRemoteIdToIdMap(ij);
    return iz.map(ib => this.getRemoteId(ij, ib, iI));
  }
  reset(ij) {
    if (!ij) {
      this.iframeIdToRemoteIdMap = new WeakMap();
      this.iframeRemoteIdToIdMap = new WeakMap();
      return;
    }
    this.iframeIdToRemoteIdMap.delete(ij);
    this.iframeRemoteIdToIdMap.delete(ij);
  }
  getIdToRemoteIdMap(ij) {
    let iz = this.iframeIdToRemoteIdMap.get(ij);
    if (!iz) {
      iz = new Map();
      this.iframeIdToRemoteIdMap.set(ij, iz);
    }
    return iz;
  }
  getRemoteIdToIdMap(ij) {
    let iz = this.iframeRemoteIdToIdMap.get(ij);
    if (!iz) {
      iz = new Map();
      this.iframeRemoteIdToIdMap.set(ij, iz);
    }
    return iz;
  }
};
var St = class {
  constructor(ij) {
    this.iframes = new WeakMap();
    this.crossOriginIframeMap = new WeakMap();
    this.crossOriginIframeMirror = new xt(O);
    this.mutationCb = ij.mutationCb;
    this.wrappedEmit = ij.wrappedEmit;
    this.stylesheetManager = ij.stylesheetManager;
    this.recordCrossOriginIframes = ij.recordCrossOriginIframes;
    this.crossOriginIframeStyleMirror = new xt(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror));
    this.mirror = ij.mirror;
    if (this.recordCrossOriginIframes) {
      window.addEventListener("message", this.handleMessage.bind(this));
    }
  }
  addIframe(ij) {
    this.iframes.set(ij, !0);
    if (ij.contentWindow) {
      this.crossOriginIframeMap.set(ij.contentWindow, ij);
    }
  }
  addLoadListener(ij) {
    this.loadListener = ij;
  }
  attachIframe(ij, iz) {
    var iI;
    this.mutationCb({
      adds: [{
        parentId: this.mirror.getId(ij),
        nextId: null,
        node: iz
      }],
      removes: [],
      texts: [],
      attributes: [],
      isAttachIframe: !0
    });
    if ((iI = this.loadListener) != null) {
      iI.call(this, ij);
    }
    if (ij.contentDocument && ij.contentDocument.adoptedStyleSheets && ij.contentDocument.adoptedStyleSheets.length > 0) {
      this.stylesheetManager.adoptStyleSheets(ij.contentDocument.adoptedStyleSheets, this.mirror.getId(ij.contentDocument));
    }
  }
  handleMessage(ij) {
    if (ij.data.type === "rrweb") {
      if (!ij.source) {
        return;
      }
      let iz = this.crossOriginIframeMap.get(ij.source);
      if (!iz) {
        return;
      }
      let iI = this.transformCrossOriginEvent(iz, ij.data.event);
      if (iI) {
        this.wrappedEmit(iI, ij.data.isCheckout);
      }
    }
  }
  transformCrossOriginEvent(ij, iz) {
    var iI;
    switch (iz.type) {
      case B.FullSnapshot:
        this.crossOriginIframeMirror.reset(ij);
        this.crossOriginIframeStyleMirror.reset(ij);
        this.replaceIdOnNode(iz.data.node, ij);
        return {
          timestamp: iz.timestamp,
          type: B.IncrementalSnapshot,
          data: {
            source: V.Mutation,
            adds: [{
              parentId: this.mirror.getId(ij),
              nextId: null,
              node: iz.data.node
            }],
            removes: [],
            texts: [],
            attributes: [],
            isAttachIframe: !0
          }
        };
      case B.Meta:
      case B.Load:
      case B.DomContentLoaded:
        return !1;
      case B.Plugin:
        return iz;
      case B.Custom:
        this.replaceIds(iz.data.payload, ij, ["id", "parentId", "previousId", "nextId"]);
        return iz;
      case B.IncrementalSnapshot:
        switch (iz.data.source) {
          case V.Mutation:
            iz.data.adds.forEach(ib => {
              this.replaceIds(ib, ij, ["parentId", "nextId", "previousId"]);
              this.replaceIdOnNode(ib.node, ij);
            });
            iz.data.removes.forEach(ib => {
              this.replaceIds(ib, ij, ["parentId", "id"]);
            });
            iz.data.attributes.forEach(ib => {
              this.replaceIds(ib, ij, ["id"]);
            });
            iz.data.texts.forEach(ib => {
              this.replaceIds(ib, ij, ["id"]);
            });
            return iz;
          case V.Drag:
          case V.TouchMove:
          case V.MouseMove:
            iz.data.positions.forEach(ib => {
              this.replaceIds(ib, ij, ["id"]);
            });
            return iz;
          case V.ViewportResize:
            return !1;
          case V.MediaInteraction:
          case V.MouseInteraction:
          case V.Scroll:
          case V.CanvasMutation:
          case V.Input:
            this.replaceIds(iz.data, ij, ["id"]);
            return iz;
          case V.StyleSheetRule:
          case V.StyleDeclaration:
            this.replaceIds(iz.data, ij, ["id"]);
            this.replaceStyleIds(iz.data, ij, ["styleId"]);
            return iz;
          case V.Font:
            return iz;
          case V.Selection:
            iz.data.ranges.forEach(ib => {
              this.replaceIds(ib, ij, ["start", "end"]);
            });
            return iz;
          case V.AdoptedStyleSheet:
            this.replaceIds(iz.data, ij, ["id"]);
            this.replaceStyleIds(iz.data, ij, ["styleIds"]);
            if ((iI = iz.data.styles) != null) {
              iI.forEach(ib => {
                this.replaceStyleIds(ib, ij, ["styleId"]);
              });
            }
            return iz;
        }
    }
  }
  replace(ij, iz, iI, ib) {
    for (let id of ib) {
      if (!!Array.isArray(iz[id]) || typeof iz[id] == "number") {
        if (Array.isArray(iz[id])) {
          iz[id] = ij.getIds(iI, iz[id]);
        } else {
          iz[id] = ij.getId(iI, iz[id]);
        }
      }
    }
    return iz;
  }
  replaceIds(ij, iz, iI) {
    return this.replace(this.crossOriginIframeMirror, ij, iz, iI);
  }
  replaceStyleIds(ij, iz, iI) {
    return this.replace(this.crossOriginIframeStyleMirror, ij, iz, iI);
  }
  replaceIdOnNode(ij, iz) {
    this.replaceIds(ij, iz, ["id"]);
    if ("childNodes" in ij) {
      ij.childNodes.forEach(iI => {
        this.replaceIdOnNode(iI, iz);
      });
    }
  }
};
var Ct = class {
  constructor(ij) {
    this.shadowDoms = new WeakSet();
    this.restorePatches = [];
    this.mutationCb = ij.mutationCb;
    this.scrollCb = ij.scrollCb;
    this.bypassOptions = ij.bypassOptions;
    this.mirror = ij.mirror;
    let iz = this;
    this.restorePatches.push(ke(Element.prototype, "attachShadow", function (iI) {
      return function (ib) {
        let id = iI.call(this, ib);
        if (this.shadowRoot) {
          iz.addShadowRoot(this.shadowRoot, this.ownerDocument);
        }
        return id;
      };
    }));
  }
  addShadowRoot(ij, iz) {
    if (y(ij)) {
      if (!this.shadowDoms.has(ij)) {
        this.shadowDoms.add(ij);
        rt(Object.assign(Object.assign({}, this.bypassOptions), {
          doc: iz,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }), ij);
        ot(Object.assign(Object.assign({}, this.bypassOptions), {
          scrollCb: this.scrollCb,
          doc: ij,
          mirror: this.mirror
        }));
        setTimeout(() => {
          if (ij.adoptedStyleSheets && ij.adoptedStyleSheets.length > 0) {
            this.bypassOptions.stylesheetManager.adoptStyleSheets(ij.adoptedStyleSheets, this.mirror.getId(ij.host));
          }
          ht({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ij);
        }, 0);
      }
    }
  }
  observeAttachShadow(ij) {
    if (ij.contentWindow) {
      let iz = this;
      this.restorePatches.push(ke(ij.contentWindow.HTMLElement.prototype, "attachShadow", function (iI) {
        return function (ib) {
          let id = iI.call(this, ib);
          if (this.shadowRoot) {
            iz.addShadowRoot(this.shadowRoot, ij.contentDocument);
          }
          return id;
        };
      }));
    }
  }
  reset() {
    this.restorePatches.forEach(ij => ij());
    this.shadowDoms = new WeakSet();
  }
};
function wt(ij, iz) {
  var iI = {};
  for (var ib in ij) {
    if (Object.prototype.hasOwnProperty.call(ij, ib) && iz.indexOf(ib) < 0) {
      iI[ib] = ij[ib];
    }
  }
  if (ij != null && typeof Object.getOwnPropertySymbols == "function") {
    for (var id = 0, ib = Object.getOwnPropertySymbols(ij); id < ib.length; id++) {
      if (iz.indexOf(ib[id]) < 0 && Object.prototype.propertyIsEnumerable.call(ij, ib[id])) {
        iI[ib[id]] = ij[ib[id]];
      }
    }
  }
  return iI;
}
function Tt(ij, iz, iI, ib) {
  function id(iU) {
    if (iU instanceof iI) {
      return iU;
    } else {
      return new iI(function (iY) {
        iY(iU);
      });
    }
  }
  return new (iI ||= Promise)(function (iU, iY) {
    function iM(iH) {
      try {
        ih(ib.next(iH));
      } catch (is) {
        iY(is);
      }
    }
    function iP(iH) {
      try {
        ih(ib.throw(iH));
      } catch (is) {
        iY(is);
      }
    }
    function ih(iH) {
      if (iH.done) {
        iU(iH.value);
      } else {
        id(iH.value).then(iM, iP);
      }
    }
    ih((ib = ib.apply(ij, iz || [])).next());
  });
}
for (var Et = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Dt = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256), Ot = 0; Ot < Et.length; Ot++) {
  Dt[Et.charCodeAt(Ot)] = Ot;
}
function kt(ij) {
  var iz = new Uint8Array(ij);
  var iI;
  var ib = iz.length;
  var id = "";
  for (iI = 0; iI < ib; iI += 3) {
    id += Et[iz[iI] >> 2];
    id += Et[(iz[iI] & 3) << 4 | iz[iI + 1] >> 4];
    id += Et[(iz[iI + 1] & 15) << 2 | iz[iI + 2] >> 6];
    id += Et[iz[iI + 2] & 63];
  }
  if (ib % 3 == 2) {
    id = id.substring(0, id.length - 1) + "=";
  } else if (ib % 3 == 1) {
    id = id.substring(0, id.length - 2) + "==";
  }
  return id;
}
var At = new Map();
function jt(ij, iz) {
  let iI = At.get(ij);
  if (!iI) {
    iI = new Map();
    At.set(ij, iI);
  }
  if (!iI.has(iz)) {
    iI.set(iz, []);
  }
  return iI.get(iz);
}
var Mt = (ij, iz, iI) => {
  if (!ij || !Ft(ij, iz) && typeof ij != "object") {
    return;
  }
  let ib = ij.constructor.name;
  let id = jt(iI, ib);
  let iU = id.indexOf(ij);
  if (iU === -1) {
    iU = id.length;
    id.push(ij);
  }
  return iU;
};
function Nt(ij, iz, iI) {
  if (ij instanceof Array) {
    return ij.map(ib => Nt(ib, iz, iI));
  }
  if (ij === null) {
    return ij;
  }
  if (ij instanceof Float32Array || ij instanceof Float64Array || ij instanceof Int32Array || ij instanceof Uint32Array || ij instanceof Uint8Array || ij instanceof Uint16Array || ij instanceof Int16Array || ij instanceof Int8Array || ij instanceof Uint8ClampedArray) {
    return {
      rr_type: ij.constructor.name,
      args: [Object.values(ij)]
    };
  }
  if (ij instanceof ArrayBuffer) {
    return {
      rr_type: ij.constructor.name,
      base64: kt(ij)
    };
  }
  if (ij instanceof DataView) {
    return {
      rr_type: ij.constructor.name,
      args: [Nt(ij.buffer, iz, iI), ij.byteOffset, ij.byteLength]
    };
  }
  if (ij instanceof HTMLImageElement) {
    let ib = ij.constructor.name;
    let {
      src: id
    } = ij;
    return {
      rr_type: ib,
      src: id
    };
  } else if (ij instanceof HTMLCanvasElement) {
    return {
      rr_type: "HTMLImageElement",
      src: ij.toDataURL()
    };
  } else if (ij instanceof ImageData) {
    return {
      rr_type: ij.constructor.name,
      args: [Nt(ij.data, iz, iI), ij.width, ij.height]
    };
  } else if (Ft(ij, iz) || typeof ij == "object") {
    return {
      rr_type: ij.constructor.name,
      index: Mt(ij, iz, iI)
    };
  }
  return ij;
}
var Pt = (ij, iz, iI) => [...ij].map(ib => Nt(ib, iz, iI));
var Ft = (ij, iz) => !!["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter(iI => typeof iz[iI] == "function").find(iI => ij instanceof iz[iI]);
function It(ij, iz, iI, ib) {
  let id = [];
  let iU = Object.getOwnPropertyNames(iz.CanvasRenderingContext2D.prototype);
  for (let iY of iU) {
    try {
      if (typeof iz.CanvasRenderingContext2D.prototype[iY] != "function") {
        continue;
      }
      let iM = ke(iz.CanvasRenderingContext2D.prototype, iY, function (iP) {
        return function (...ih) {
          if (!R(this.canvas, iI, ib, true)) {
            setTimeout(() => {
              let iH = Pt([...ih], iz, this);
              ij(this.canvas, {
                type: Ve["2D"],
                property: iY,
                args: iH
              });
            }, 0);
          }
          return iP.apply(this, ih);
        };
      });
      id.push(iM);
    } catch {
      let iP = Oe(iz.CanvasRenderingContext2D.prototype, iY, {
        set(ih) {
          ij(this.canvas, {
            type: Ve["2D"],
            property: iY,
            args: [ih],
            setter: !0
          });
        }
      });
      id.push(iP);
    }
  }
  return () => {
    id.forEach(ih => ih());
  };
}
function Lt(ij, iz, iI) {
  let ib = [];
  try {
    let id = ke(ij.HTMLCanvasElement.prototype, "getContext", function (iU) {
      return function (iY, ...iM) {
        if (!R(this, iz, iI, true) && !("__context" in this)) {
          this.__context = iY;
        }
        return iU.apply(this, [iY, ...iM]);
      };
    });
    ib.push(id);
  } catch {
    console.error("failed to patch HTMLCanvasElement.prototype.getContext");
  }
  return () => {
    ib.forEach(iU => iU());
  };
}
function Rt(ij, iz, iI, ib, id, iU, iY) {
  let iM = [];
  let iP = Object.getOwnPropertyNames(ij);
  for (let ih of iP) {
    if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(ih)) {
      try {
        if (typeof ij[ih] != "function") {
          continue;
        }
        let iH = ke(ij, ih, function (is) {
          return function (...iL) {
            let il = is.apply(this, iL);
            Mt(il, iY, this);
            if (!R(this.canvas, ib, id, !0)) {
              let iB = {
                type: iz,
                property: ih,
                args: Pt([...iL], iY, this)
              };
              iI(this.canvas, iB);
            }
            return il;
          };
        });
        iM.push(iH);
      } catch {
        let is = Oe(ij, ih, {
          set(iL) {
            iI(this.canvas, {
              type: iz,
              property: ih,
              args: [iL],
              setter: !0
            });
          }
        });
        iM.push(is);
      }
    }
  }
  return iM;
}
function zt(ij, iz, iI, ib, id) {
  let iU = [];
  iU.push(...Rt(iz.WebGLRenderingContext.prototype, Ve.WebGL, ij, iI, ib, id, iz));
  if (iz.WebGL2RenderingContext !== undefined) {
    iU.push(...Rt(iz.WebGL2RenderingContext.prototype, Ve.WebGL2, ij, iI, ib, id, iz));
  }
  return () => {
    iU.forEach(iY => iY());
  };
}
var Bt = i0((ij, iz) => {
  iz.exports = {};
});
var Vt = null;
try {
  Vt = (typeof module !== "undefined" && typeof module.require == "function" && module.require("worker_threads") || typeof __non_webpack_require__ == "function" && __non_webpack_require__("worker_threads") || typeof Z == "function" && Bt()).Worker;
} catch {}
function Ht(ij, iz) {
  return Buffer.from(ij, "base64").toString(iz ? "utf16" : "utf8");
}
function Ut(ij, iz, iI) {
  var ib = iz === undefined ? null : iz;
  var id = Ht(ij, iI === undefined ? !1 : iI);
  var iU = id.indexOf("\n", 10) + 1;
  var iY = id.substring(iU) + (ib ? "//# sourceMappingURL=" + ib : "");
  return function (iM) {
    return new Vt(iY, Object.assign({}, iM, {
      eval: !0
    }));
  };
}
function Wt(ij, iz) {
  var iI = atob(ij);
  if (iz) {
    var ib = new Uint8Array(iI.length);
    for (var id = 0, iU = iI.length; id < iU; ++id) {
      ib[id] = iI.charCodeAt(id);
    }
    return String.fromCharCode.apply(null, new Uint16Array(ib.buffer));
  }
  return iI;
}
function Gt(ij, iz, iI) {
  var ib = iz === undefined ? null : iz;
  var id = Wt(ij, iI === undefined ? !1 : iI);
  var iU = id.indexOf("\n", 10) + 1;
  var iY = id.substring(iU) + (ib ? "//# sourceMappingURL=" + ib : "");
  var iM = new Blob([iY], {
    type: "application/javascript"
  });
  return URL.createObjectURL(iM);
}
function U(ij, iz, iI) {
  var ib;
  return function (id) {
    ib ||= Gt(ij, iz, iI);
    return new Worker(ib, id);
  };
}
var Kt = Object.prototype.toString.call(typeof process !== "undefined" ? process : 0) === "[object process]";
function qt() {
  return Kt;
}
function Jt(ij, iz, iI) {
  if (qt()) {
    return Ut(ij, iz, iI);
  } else {
    return U(ij, iz, iI);
  }
}
var Yt = Jt("Lyogcm9sbHVwLXBsdWdpbi13ZWItd29ya2VyLWxvYWRlciAqLwooZnVuY3Rpb24gKCkgewogICAgJ3VzZSBzdHJpY3QnOwoKICAgIC8qISAqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKg0KICAgIENvcHlyaWdodCAoYykgTWljcm9zb2Z0IENvcnBvcmF0aW9uLg0KDQogICAgUGVybWlzc2lvbiB0byB1c2UsIGNvcHksIG1vZGlmeSwgYW5kL29yIGRpc3RyaWJ1dGUgdGhpcyBzb2Z0d2FyZSBmb3IgYW55DQogICAgcHVycG9zZSB3aXRoIG9yIHdpdGhvdXQgZmVlIGlzIGhlcmVieSBncmFudGVkLg0KDQogICAgVEhFIFNPRlRXQVJFIElTIFBST1ZJREVEICJBUyBJUyIgQU5EIFRIRSBBVVRIT1IgRElTQ0xBSU1TIEFMTCBXQVJSQU5USUVTIFdJVEgNCiAgICBSRUdBUkQgVE8gVEhJUyBTT0ZUV0FSRSBJTkNMVURJTkcgQUxMIElNUExJRUQgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFkNCiAgICBBTkQgRklUTkVTUy4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFIEFVVEhPUiBCRSBMSUFCTEUgRk9SIEFOWSBTUEVDSUFMLCBESVJFQ1QsDQogICAgSU5ESVJFQ1QsIE9SIENPTlNFUVVFTlRJQUwgREFNQUdFUyBPUiBBTlkgREFNQUdFUyBXSEFUU09FVkVSIFJFU1VMVElORyBGUk9NDQogICAgTE9TUyBPRiBVU0UsIERBVEEgT1IgUFJPRklUUywgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIE5FR0xJR0VOQ0UgT1INCiAgICBPVEhFUiBUT1JUSU9VUyBBQ1RJT04sIEFSSVNJTkcgT1VUIE9GIE9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUgVVNFIE9SDQogICAgUEVSRk9STUFOQ0UgT0YgVEhJUyBTT0ZUV0FSRS4NCiAgICAqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiAqLw0KDQogICAgZnVuY3Rpb24gX19hd2FpdGVyKHRoaXNBcmcsIF9hcmd1bWVudHMsIFAsIGdlbmVyYXRvcikgew0KICAgICAgICBmdW5jdGlvbiBhZG9wdCh2YWx1ZSkgeyByZXR1cm4gdmFsdWUgaW5zdGFuY2VvZiBQID8gdmFsdWUgOiBuZXcgUChmdW5jdGlvbiAocmVzb2x2ZSkgeyByZXNvbHZlKHZhbHVlKTsgfSk7IH0NCiAgICAgICAgcmV0dXJuIG5ldyAoUCB8fCAoUCA9IFByb21pc2UpKShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7DQogICAgICAgICAgICBmdW5jdGlvbiBmdWxmaWxsZWQodmFsdWUpIHsgdHJ5IHsgc3RlcChnZW5lcmF0b3IubmV4dCh2YWx1ZSkpOyB9IGNhdGNoIChlKSB7IHJlamVjdChlKTsgfSB9DQogICAgICAgICAgICBmdW5jdGlvbiByZWplY3RlZCh2YWx1ZSkgeyB0cnkgeyBzdGVwKGdlbmVyYXRvclsidGhyb3ciXSh2YWx1ZSkpOyB9IGNhdGNoIChlKSB7IHJlamVjdChlKTsgfSB9DQogICAgICAgICAgICBmdW5jdGlvbiBzdGVwKHJlc3VsdCkgeyByZXN1bHQuZG9uZSA/IHJlc29sdmUocmVzdWx0LnZhbHVlKSA6IGFkb3B0KHJlc3VsdC52YWx1ZSkudGhlbihmdWxmaWxsZWQsIHJlamVjdGVkKTsgfQ0KICAgICAgICAgICAgc3RlcCgoZ2VuZXJhdG9yID0gZ2VuZXJhdG9yLmFwcGx5KHRoaXNBcmcsIF9hcmd1bWVudHMgfHwgW10pKS5uZXh0KCkpOw0KICAgICAgICB9KTsNCiAgICB9CgogICAgLyoKICAgICAqIGJhc2U2NC1hcnJheWJ1ZmZlciAxLjAuMSA8aHR0cHM6Ly9naXRodWIuY29tL25pa2xhc3ZoL2Jhc2U2NC1hcnJheWJ1ZmZlcj4KICAgICAqIENvcHlyaWdodCAoYykgMjAyMSBOaWtsYXMgdm9uIEhlcnR6ZW4gPGh0dHBzOi8vaGVydHplbi5jb20+CiAgICAgKiBSZWxlYXNlZCB1bmRlciBNSVQgTGljZW5zZQogICAgICovCiAgICB2YXIgY2hhcnMgPSAnQUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVphYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ejAxMjM0NTY3ODkrLyc7CiAgICAvLyBVc2UgYSBsb29rdXAgdGFibGUgdG8gZmluZCB0aGUgaW5kZXguCiAgICB2YXIgbG9va3VwID0gdHlwZW9mIFVpbnQ4QXJyYXkgPT09ICd1bmRlZmluZWQnID8gW10gOiBuZXcgVWludDhBcnJheSgyNTYpOwogICAgZm9yICh2YXIgaSA9IDA7IGkgPCBjaGFycy5sZW5ndGg7IGkrKykgewogICAgICAgIGxvb2t1cFtjaGFycy5jaGFyQ29kZUF0KGkpXSA9IGk7CiAgICB9CiAgICB2YXIgZW5jb2RlID0gZnVuY3Rpb24gKGFycmF5YnVmZmVyKSB7CiAgICAgICAgdmFyIGJ5dGVzID0gbmV3IFVpbnQ4QXJyYXkoYXJyYXlidWZmZXIpLCBpLCBsZW4gPSBieXRlcy5sZW5ndGgsIGJhc2U2NCA9ICcnOwogICAgICAgIGZvciAoaSA9IDA7IGkgPCBsZW47IGkgKz0gMykgewogICAgICAgICAgICBiYXNlNjQgKz0gY2hhcnNbYnl0ZXNbaV0gPj4gMl07CiAgICAgICAgICAgIGJhc2U2NCArPSBjaGFyc1soKGJ5dGVzW2ldICYgMykgPDwgNCkgfCAoYnl0ZXNbaSArIDFdID4+IDQpXTsKICAgICAgICAgICAgYmFzZTY0ICs9IGNoYXJzWygoYnl0ZXNbaSArIDFdICYgMTUpIDw8IDIpIHwgKGJ5dGVzW2kgKyAyXSA+PiA2KV07CiAgICAgICAgICAgIGJhc2U2NCArPSBjaGFyc1tieXRlc1tpICsgMl0gJiA2M107CiAgICAgICAgfQogICAgICAgIGlmIChsZW4gJSAzID09PSAyKSB7CiAgICAgICAgICAgIGJhc2U2NCA9IGJhc2U2NC5zdWJzdHJpbmcoMCwgYmFzZTY0Lmxlbmd0aCAtIDEpICsgJz0nOwogICAgICAgIH0KICAgICAgICBlbHNlIGlmIChsZW4gJSAzID09PSAxKSB7CiAgICAgICAgICAgIGJhc2U2NCA9IGJhc2U2NC5zdWJzdHJpbmcoMCwgYmFzZTY0Lmxlbmd0aCAtIDIpICsgJz09JzsKICAgICAgICB9CiAgICAgICAgcmV0dXJuIGJhc2U2NDsKICAgIH07CgogICAgY29uc3QgbGFzdEJsb2JNYXAgPSBuZXcgTWFwKCk7DQogICAgY29uc3QgdHJhbnNwYXJlbnRCbG9iTWFwID0gbmV3IE1hcCgpOw0KICAgIGZ1bmN0aW9uIGdldFRyYW5zcGFyZW50QmxvYkZvcih3aWR0aCwgaGVpZ2h0LCBkYXRhVVJMT3B0aW9ucykgew0KICAgICAgICByZXR1cm4gX19hd2FpdGVyKHRoaXMsIHZvaWQgMCwgdm9pZCAwLCBmdW5jdGlvbiogKCkgew0KICAgICAgICAgICAgY29uc3QgaWQgPSBgJHt3aWR0aH0tJHtoZWlnaHR9YDsNCiAgICAgICAgICAgIGlmICgnT2Zmc2NyZWVuQ2FudmFzJyBpbiBnbG9iYWxUaGlzKSB7DQogICAgICAgICAgICAgICAgaWYgKHRyYW5zcGFyZW50QmxvYk1hcC5oYXMoaWQpKQ0KICAgICAgICAgICAgICAgICAgICByZXR1cm4gdHJhbnNwYXJlbnRCbG9iTWFwLmdldChpZCk7DQogICAgICAgICAgICAgICAgY29uc3Qgb2Zmc2NyZWVuID0gbmV3IE9mZnNjcmVlbkNhbnZhcyh3aWR0aCwgaGVpZ2h0KTsNCiAgICAgICAgICAgICAgICBvZmZzY3JlZW4uZ2V0Q29udGV4dCgnMmQnKTsNCiAgICAgICAgICAgICAgICBjb25zdCBibG9iID0geWllbGQgb2Zmc2NyZWVuLmNvbnZlcnRUb0Jsb2IoZGF0YVVSTE9wdGlvbnMpOw0KICAgICAgICAgICAgICAgIGNvbnN0IGFycmF5QnVmZmVyID0geWllbGQgYmxvYi5hcnJheUJ1ZmZlcigpOw0KICAgICAgICAgICAgICAgIGNvbnN0IGJhc2U2NCA9IGVuY29kZShhcnJheUJ1ZmZlcik7DQogICAgICAgICAgICAgICAgdHJhbnNwYXJlbnRCbG9iTWFwLnNldChpZCwgYmFzZTY0KTsNCiAgICAgICAgICAgICAgICByZXR1cm4gYmFzZTY0Ow0KICAgICAgICAgICAgfQ0KICAgICAgICAgICAgZWxzZSB7DQogICAgICAgICAgICAgICAgcmV0dXJuICcnOw0KICAgICAgICAgICAgfQ0KICAgICAgICB9KTsNCiAgICB9DQogICAgY29uc3Qgd29ya2VyID0gc2VsZjsNCiAgICB3b3JrZXIub25tZXNzYWdlID0gZnVuY3Rpb24gKGUpIHsNCiAgICAgICAgcmV0dXJuIF9fYXdhaXRlcih0aGlzLCB2b2lkIDAsIHZvaWQgMCwgZnVuY3Rpb24qICgpIHsNCiAgICAgICAgICAgIGlmICgnT2Zmc2NyZWVuQ2FudmFzJyBpbiBnbG9iYWxUaGlzKSB7DQogICAgICAgICAgICAgICAgY29uc3QgeyBpZCwgYml0bWFwLCB3aWR0aCwgaGVpZ2h0LCBkYXRhVVJMT3B0aW9ucyB9ID0gZS5kYXRhOw0KICAgICAgICAgICAgICAgIGNvbnN0IHRyYW5zcGFyZW50QmFzZTY0ID0gZ2V0VHJhbnNwYXJlbnRCbG9iRm9yKHdpZHRoLCBoZWlnaHQsIGRhdGFVUkxPcHRpb25zKTsNCiAgICAgICAgICAgICAgICBjb25zdCBvZmZzY3JlZW4gPSBuZXcgT2Zmc2NyZWVuQ2FudmFzKHdpZHRoLCBoZWlnaHQpOw0KICAgICAgICAgICAgICAgIGNvbnN0IGN0eCA9IG9mZnNjcmVlbi5nZXRDb250ZXh0KCcyZCcpOw0KICAgICAgICAgICAgICAgIGN0eC5kcmF3SW1hZ2UoYml0bWFwLCAwLCAwKTsNCiAgICAgICAgICAgICAgICBiaXRtYXAuY2xvc2UoKTsNCiAgICAgICAgICAgICAgICBjb25zdCBibG9iID0geWllbGQgb2Zmc2NyZWVuLmNvbnZlcnRUb0Jsb2IoZGF0YVVSTE9wdGlvbnMpOw0KICAgICAgICAgICAgICAgIGNvbnN0IHR5cGUgPSBibG9iLnR5cGU7DQogICAgICAgICAgICAgICAgY29uc3QgYXJyYXlCdWZmZXIgPSB5aWVsZCBibG9iLmFycmF5QnVmZmVyKCk7DQogICAgICAgICAgICAgICAgY29uc3QgYmFzZTY0ID0gZW5jb2RlKGFycmF5QnVmZmVyKTsNCiAgICAgICAgICAgICAgICBpZiAoIWxhc3RCbG9iTWFwLmhhcyhpZCkgJiYgKHlpZWxkIHRyYW5zcGFyZW50QmFzZTY0KSA9PT0gYmFzZTY0KSB7DQogICAgICAgICAgICAgICAgICAgIGxhc3RCbG9iTWFwLnNldChpZCwgYmFzZTY0KTsNCiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHdvcmtlci5wb3N0TWVzc2FnZSh7IGlkIH0pOw0KICAgICAgICAgICAgICAgIH0NCiAgICAgICAgICAgICAgICBpZiAobGFzdEJsb2JNYXAuZ2V0KGlkKSA9PT0gYmFzZTY0KQ0KICAgICAgICAgICAgICAgICAgICByZXR1cm4gd29ya2VyLnBvc3RNZXNzYWdlKHsgaWQgfSk7DQogICAgICAgICAgICAgICAgd29ya2VyLnBvc3RNZXNzYWdlKHsNCiAgICAgICAgICAgICAgICAgICAgaWQsDQogICAgICAgICAgICAgICAgICAgIHR5cGUsDQogICAgICAgICAgICAgICAgICAgIGJhc2U2NCwNCiAgICAgICAgICAgICAgICAgICAgd2lkdGgsDQogICAgICAgICAgICAgICAgICAgIGhlaWdodCwNCiAgICAgICAgICAgICAgICB9KTsNCiAgICAgICAgICAgICAgICBsYXN0QmxvYk1hcC5zZXQoaWQsIGJhc2U2NCk7DQogICAgICAgICAgICB9DQogICAgICAgICAgICBlbHNlIHsNCiAgICAgICAgICAgICAgICByZXR1cm4gd29ya2VyLnBvc3RNZXNzYWdlKHsgaWQ6IGUuZGF0YS5pZCB9KTsNCiAgICAgICAgICAgIH0NCiAgICAgICAgfSk7DQogICAgfTsKCn0pKCk7Cgo=", null, !1);
var Xt = class {
  constructor(ij) {
    this.pendingCanvasMutations = new Map();
    this.rafStamps = {
      latestId: 0,
      invokeId: null
    };
    this.frozen = !1;
    this.locked = !1;
    this.processMutation = (iM, iP) => {
      if (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) {
        this.rafStamps.invokeId = this.rafStamps.latestId;
      }
      if (!this.pendingCanvasMutations.has(iM)) {
        this.pendingCanvasMutations.set(iM, []);
      }
      this.pendingCanvasMutations.get(iM).push(iP);
    };
    let {
      sampling: iz = "all",
      win: iI,
      blockClass: ib,
      blockSelector: id,
      recordCanvas: iU,
      dataURLOptions: iY
    } = ij;
    this.mutationCb = ij.mutationCb;
    this.mirror = ij.mirror;
    if (iU && iz === "all") {
      this.initCanvasMutationObserver(iI, ib, id);
    }
    if (iU && typeof iz == "number") {
      this.initCanvasFPSObserver(iz, iI, ib, id, {
        dataURLOptions: iY
      });
    }
  }
  reset() {
    this.pendingCanvasMutations.clear();
    if (this.resetObservers) {
      this.resetObservers();
    }
  }
  freeze() {
    this.frozen = !0;
  }
  unfreeze() {
    this.frozen = !1;
  }
  lock() {
    this.locked = !0;
  }
  unlock() {
    this.locked = !1;
  }
  initCanvasFPSObserver(ij, iz, iI, ib, id) {
    let iU = Lt(iz, iI, ib);
    let iY = new Map();
    let iM = new Yt();
    iM.onmessage = il => {
      let {
        id: iB
      } = il.data;
      iY.set(iB, !1);
      if (!("base64" in il.data)) {
        return;
      }
      let {
        base64: iE,
        type: io,
        width: ic,
        height: iQ
      } = il.data;
      this.mutationCb({
        id: iB,
        type: Ve["2D"],
        commands: [{
          property: "clearRect",
          args: [0, 0, ic, iQ]
        }, {
          property: "drawImage",
          args: [{
            rr_type: "ImageBitmap",
            args: [{
              rr_type: "Blob",
              data: [{
                rr_type: "ArrayBuffer",
                base64: iE
              }],
              type: io
            }]
          }, 0, 0]
        }]
      });
    };
    let iP = 1000 / ij;
    let ih = 0;
    let iH;
    let is = () => {
      let il = [];
      iz.document.querySelectorAll("canvas").forEach(iB => {
        if (!R(iB, iI, ib, true)) {
          il.push(iB);
        }
      });
      return il;
    };
    let iL = il => {
      if (ih && il - ih < iP) {
        iH = requestAnimationFrame(iL);
        return;
      }
      ih = il;
      is().forEach(iB => Tt(this, undefined, undefined, function* () {
        let iE = this.mirror.getId(iB);
        if (iY.get(iE)) {
          return;
        }
        iY.set(iE, !0);
        if (["webgl", "webgl2"].includes(iB.__context)) {
          let ic = iB.getContext(iB.__context);
          if (ic?.getContextAttributes()?.preserveDrawingBuffer === false) {
            ic?.clear(ic.COLOR_BUFFER_BIT);
          }
        }
        let io = yield createImageBitmap(iB);
        iM.postMessage({
          id: iE,
          bitmap: io,
          width: iB.width,
          height: iB.height,
          dataURLOptions: id.dataURLOptions
        }, [io]);
      }));
      iH = requestAnimationFrame(iL);
    };
    iH = requestAnimationFrame(iL);
    this.resetObservers = () => {
      iU();
      cancelAnimationFrame(iH);
    };
  }
  initCanvasMutationObserver(ij, iz, iI) {
    this.startRAFTimestamping();
    this.startPendingCanvasMutationFlusher();
    let ib = Lt(ij, iz, iI);
    let id = It(this.processMutation.bind(this), ij, iz, iI);
    let iU = zt(this.processMutation.bind(this), ij, iz, iI, this.mirror);
    this.resetObservers = () => {
      ib();
      id();
      iU();
    };
  }
  startPendingCanvasMutationFlusher() {
    requestAnimationFrame(() => this.flushPendingCanvasMutations());
  }
  startRAFTimestamping() {
    let ij = iz => {
      this.rafStamps.latestId = iz;
      requestAnimationFrame(ij);
    };
    requestAnimationFrame(ij);
  }
  flushPendingCanvasMutations() {
    this.pendingCanvasMutations.forEach((ij, iz) => {
      let iI = this.mirror.getId(iz);
      this.flushPendingCanvasMutationFor(iz, iI);
    });
    requestAnimationFrame(() => this.flushPendingCanvasMutations());
  }
  flushPendingCanvasMutationFor(ij, iz) {
    if (this.frozen || this.locked) {
      return;
    }
    let iI = this.pendingCanvasMutations.get(ij);
    if (!iI || iz === -1) {
      return;
    }
    let ib = iI.map(iU => wt(iU, ["type"]));
    let {
      type: id
    } = iI[0];
    this.mutationCb({
      id: iz,
      type: id,
      commands: ib
    });
    this.pendingCanvasMutations.delete(ij);
  }
};
var Zt = class {
  constructor(ij) {
    this.trackedLinkElements = new WeakSet();
    this.styleMirror = new ze();
    this.mutationCb = ij.mutationCb;
    this.adoptedStyleSheetCb = ij.adoptedStyleSheetCb;
  }
  attachLinkElement(ij, iz) {
    if ("_cssText" in iz.attributes) {
      this.mutationCb({
        adds: [],
        removes: [],
        texts: [],
        attributes: [{
          id: iz.id,
          attributes: iz.attributes
        }]
      });
    }
    this.trackLinkElement(ij);
  }
  trackLinkElement(ij) {
    if (!this.trackedLinkElements.has(ij)) {
      this.trackedLinkElements.add(ij);
      this.trackStylesheetInLinkElement(ij);
    }
  }
  adoptStyleSheets(ij, iz) {
    if (ij.length === 0) {
      return;
    }
    let iI = {
      id: iz,
      styleIds: []
    };
    let ib = [];
    for (let id of ij) {
      let iU;
      if (this.styleMirror.has(id)) {
        iU = this.styleMirror.getId(id);
      } else {
        iU = this.styleMirror.add(id);
        let iY = Array.from(id.rules || CSSRule);
        ib.push({
          styleId: iU,
          rules: iY.map((iM, iP) => ({
            rule: te(iM),
            index: iP
          }))
        });
      }
      iI.styleIds.push(iU);
    }
    if (ib.length > 0) {
      iI.styles = ib;
    }
    this.adoptedStyleSheetCb(iI);
  }
  reset() {
    this.styleMirror.reset();
    this.trackedLinkElements = new WeakSet();
  }
  trackStylesheetInLinkElement(ij) {}
};
function W(ij) {
  return Object.assign(Object.assign({}, ij), {
    timestamp: Date.now()
  });
}
var G;
var Qt;
var $t;
var en = !1;
var K = C();
function tn(ij = {}) {
  let {
    emit: iz,
    checkoutEveryNms: iI,
    checkoutEveryNth: ib,
    blockClass: id = "rr-block",
    blockSelector: iU = null,
    ignoreClass: iY = "rr-ignore",
    maskTextClass: iM = "rr-mask",
    maskTextSelector: iP = null,
    inlineStylesheet: ih = !0,
    maskAllInputs: iH,
    maskInputOptions: is,
    slimDOMOptions: iL,
    maskInputFn: il,
    maskTextFn: iB,
    hooks: iE,
    packFn: io,
    sampling: ic = {},
    dataURLOptions: iQ = {},
    mousemoveWait: iD,
    recordCanvas: iw = !1,
    recordCrossOriginIframes: iG = !1,
    userTriggeredOnInput: ik = !1,
    collectFonts: iX = !1,
    inlineImages: iv = !1,
    plugins: iT,
    keepIframeSrcFn: iV = () => !1,
    ignoreCSSAttributes: ia = new Set([])
  } = ij;
  let iq = iG ? window.parent === window : !0;
  let iC = !1;
  if (!iq) {
    try {
      window.parent.document;
      iC = !1;
    } catch {
      iC = !0;
    }
  }
  if (iq && !iz) {
    throw Error("emit function is required");
  }
  if (iD !== undefined && ic.mousemove === undefined) {
    ic.mousemove = iD;
  }
  K.reset();
  let iJ = iH === !0 ? {
    color: !0,
    date: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
    textarea: !0,
    select: !0,
    password: !0
  } : is === undefined ? {
    password: !0
  } : is;
  let iF = iL === !0 || iL === "all" ? {
    script: !0,
    comment: !0,
    headFavicon: !0,
    headWhitespace: !0,
    headMetaSocial: !0,
    headMetaRobots: !0,
    headMetaHttpEquiv: !0,
    headMetaVerification: !0,
    headMetaAuthorship: iL === "all",
    headMetaDescKeywords: iL === "all"
  } : iL || {};
  Fe();
  let iN;
  let iR = 0;
  let ig = iO => {
    for (let im of iT || []) {
      if (im.eventProcessor) {
        iO = im.eventProcessor(iO);
      }
    }
    if (io) {
      iO = io(iO);
    }
    return iO;
  };
  G = (iO, im) => {
    if (Ze[0]?.isFrozen() && iO.type !== B.FullSnapshot && (iO.type !== B.IncrementalSnapshot || iO.data.source !== V.Mutation)) {
      Ze.forEach(iW => iW.unfreeze());
    }
    if (iq) {
      iz?.(ig(iO), im);
    } else if (iC) {
      let iW = {
        type: "rrweb",
        event: ig(iO),
        isCheckout: im
      };
      window.parent.postMessage(iW, "*");
    }
    if (iO.type === B.FullSnapshot) {
      iN = iO;
      iR = 0;
    } else if (iO.type === B.IncrementalSnapshot) {
      if (iO.data.source === V.Mutation && iO.data.isAttachIframe) {
        return;
      }
      iR++;
      let iu = ib && iR >= ib;
      let iS = iI && iO.timestamp - iN.timestamp > iI;
      if (iu || iS) {
        Qt(true);
      }
    }
  };
  let iK = iO => {
    G(W({
      type: B.IncrementalSnapshot,
      data: Object.assign({
        source: V.Mutation
      }, iO)
    }));
  };
  let iy = iO => G(W({
    type: B.IncrementalSnapshot,
    data: Object.assign({
      source: V.Scroll
    }, iO)
  }));
  let ix = iO => G(W({
    type: B.IncrementalSnapshot,
    data: Object.assign({
      source: V.CanvasMutation
    }, iO)
  }));
  let iZ = new Zt({
    mutationCb: iK,
    adoptedStyleSheetCb: iO => G(W({
      type: B.IncrementalSnapshot,
      data: Object.assign({
        source: V.AdoptedStyleSheet
      }, iO)
    }))
  });
  let ir = new St({
    mirror: K,
    mutationCb: iK,
    stylesheetManager: iZ,
    recordCrossOriginIframes: iG,
    wrappedEmit: G
  });
  for (let iO of iT || []) {
    if (iO.getMirror) {
      iO.getMirror({
        nodeMirror: K,
        crossOriginIframeMirror: ir.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: ir.crossOriginIframeStyleMirror
      });
    }
  }
  $t = new Xt({
    recordCanvas: iw,
    mutationCb: ix,
    win: window,
    blockClass: id,
    blockSelector: iU,
    mirror: K,
    sampling: ic.canvas,
    dataURLOptions: iQ
  });
  let iA = new Ct({
    mutationCb: iK,
    scrollCb: iy,
    bypassOptions: {
      blockClass: id,
      blockSelector: iU,
      maskTextClass: iM,
      maskTextSelector: iP,
      inlineStylesheet: ih,
      maskInputOptions: iJ,
      dataURLOptions: iQ,
      maskTextFn: iB,
      maskInputFn: il,
      recordCanvas: iw,
      inlineImages: iv,
      sampling: ic,
      slimDOMOptions: iF,
      iframeManager: ir,
      stylesheetManager: iZ,
      canvasManager: $t,
      keepIframeSrcFn: iV
    },
    mirror: K
  });
  Qt = (im = !1) => {
    G(W({
      type: B.Meta,
      data: {
        href: window.location.href,
        width: je(),
        height: Ae()
      }
    }), im);
    iZ.reset();
    Ze.forEach(iu => iu.lock());
    let iW = we(document, {
      mirror: K,
      blockClass: id,
      blockSelector: iU,
      maskTextClass: iM,
      maskTextSelector: iP,
      inlineStylesheet: ih,
      maskAllInputs: iJ,
      maskTextFn: iB,
      slimDOM: iF,
      dataURLOptions: iQ,
      recordCanvas: iw,
      inlineImages: iv,
      onSerialize: iu => {
        if (Ie(iu, K)) {
          ir.addIframe(iu);
        }
        if (Le(iu, K)) {
          iZ.trackLinkElement(iu);
        }
        if (Re(iu)) {
          iA.addShadowRoot(iu.shadowRoot, document);
        }
      },
      onIframeLoad: (iu, iS) => {
        ir.attachIframe(iu, iS);
        iA.observeAttachShadow(iu);
      },
      onStylesheetLoad: (iu, iS) => {
        iZ.attachLinkElement(iu, iS);
      },
      keepIframeSrcFn: iV
    });
    if (!iW) {
      return console.warn("Failed to snapshot the document");
    }
    G(W({
      type: B.FullSnapshot,
      data: {
        node: iW,
        initialOffset: {
          left: window.pageXOffset === undefined ? (document == null ? undefined : document.documentElement.scrollLeft) || (document == null ? undefined : document.body)?.parentElement?.scrollLeft || (document == null ? undefined : document.body)?.scrollLeft || 0 : window.pageXOffset,
          top: window.pageYOffset === undefined ? (document == null ? undefined : document.documentElement.scrollTop) || (document == null ? undefined : document.body)?.parentElement?.scrollTop || (document == null ? undefined : document.body)?.scrollTop || 0 : window.pageYOffset
        }
      }
    }));
    Ze.forEach(iu => iu.unlock());
    if (document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0) {
      iZ.adoptStyleSheets(document.adoptedStyleSheets, K.getId(document));
    }
  };
  try {
    let im = [];
    im.push(L("DOMContentLoaded", () => {
      G(W({
        type: B.DomContentLoaded,
        data: {}
      }));
    }));
    let iW = iS => bt({
      mutationCb: iK,
      mousemoveCb: (ip, j0) => G(W({
        type: B.IncrementalSnapshot,
        data: {
          source: j0,
          positions: ip
        }
      })),
      mouseInteractionCb: ip => G(W({
        type: B.IncrementalSnapshot,
        data: Object.assign({
          source: V.MouseInteraction
        }, ip)
      })),
      scrollCb: iy,
      viewportResizeCb: ip => G(W({
        type: B.IncrementalSnapshot,
        data: Object.assign({
          source: V.ViewportResize
        }, ip)
      })),
      inputCb: ip => G(W({
        type: B.IncrementalSnapshot,
        data: Object.assign({
          source: V.Input
        }, ip)
      })),
      mediaInteractionCb: ip => G(W({
        type: B.IncrementalSnapshot,
        data: Object.assign({
          source: V.MediaInteraction
        }, ip)
      })),
      styleSheetRuleCb: ip => G(W({
        type: B.IncrementalSnapshot,
        data: Object.assign({
          source: V.StyleSheetRule
        }, ip)
      })),
      styleDeclarationCb: ip => G(W({
        type: B.IncrementalSnapshot,
        data: Object.assign({
          source: V.StyleDeclaration
        }, ip)
      })),
      canvasMutationCb: ix,
      fontCb: ip => G(W({
        type: B.IncrementalSnapshot,
        data: Object.assign({
          source: V.Font
        }, ip)
      })),
      selectionCb: ip => {
        G(W({
          type: B.IncrementalSnapshot,
          data: Object.assign({
            source: V.Selection
          }, ip)
        }));
      },
      blockClass: id,
      ignoreClass: iY,
      maskTextClass: iM,
      maskTextSelector: iP,
      maskInputOptions: iJ,
      inlineStylesheet: ih,
      sampling: ic,
      recordCanvas: iw,
      inlineImages: iv,
      userTriggeredOnInput: ik,
      collectFonts: iX,
      doc: iS,
      maskInputFn: il,
      maskTextFn: iB,
      keepIframeSrcFn: iV,
      blockSelector: iU,
      slimDOMOptions: iF,
      dataURLOptions: iQ,
      mirror: K,
      iframeManager: ir,
      stylesheetManager: iZ,
      shadowDomManager: iA,
      canvasManager: $t,
      ignoreCSSAttributes: ia,
      plugins: iT?.filter(ip => ip.observer)?.map(ip => ({
        observer: ip.observer,
        options: ip.options,
        callback: j0 => G(W({
          type: B.Plugin,
          data: {
            plugin: ip.name,
            payload: j0
          }
        }))
      })) || []
    }, iE);
    ir.addLoadListener(iS => {
      im.push(iW(iS.contentDocument));
    });
    let iu = () => {
      Qt();
      im.push(iW(document));
      en = !0;
    };
    if (document.readyState === "interactive" || document.readyState === "complete") {
      iu();
    } else {
      im.push(L("load", () => {
        G(W({
          type: B.Load,
          data: {}
        }));
        iu();
      }, window));
    }
    return () => {
      im.forEach(iS => iS());
      en = !1;
    };
  } catch (iS) {
    console.warn(iS);
  }
}
tn.addCustomEvent = (ij, iz) => {
  if (!en) {
    throw Error("please add custom event after start recording");
  }
  G(W({
    type: B.Custom,
    data: {
      tag: ij,
      payload: iz
    }
  }));
};
tn.freezePage = () => {
  Ze.forEach(ij => ij.freeze());
};
tn.takeFullSnapshot = ij => {
  if (!en) {
    throw Error("please take full snapshot after start recording");
  }
  Qt(ij);
};
tn.mirror = K;
var nn = 20000;
var rn = [];
var q = null;
var an = null;
async function on() {
  return !1;
}
async function sn(ij) {
  try {
    if (q || !(await on())) {
      return;
    }
    an = ij;
    rn = [];
    q = tn({
      emit(iz) {
        rn.push(iz);
        if (rn.length > nn) {
          J();
        }
      },
      maskTextSelector: ".rec-mask",
      blockClass: "rec-block",
      recordCanvas: !1,
      collectFonts: !1,
      sampling: {
        mousemove: 300,
        scroll: 200,
        input: "last"
      },
      checkoutEveryNms: 15000
    });
  } catch {
    q = null;
  }
}
function J() {
  try {
    if (q) {
      q();
    }
  } catch {}
  q = null;
}
function cn({
  booked: ij = !1,
  outcome: iz = "",
  msg: iI = ""
} = {}) {
  try {
    J();
    let ib = rn;
    let id = an;
    rn = [];
    an = null;
    if (!id || ib.length < 2) {
      return;
    }
    window.api?.sessionRecording?.upload?.({
      sessionKey: id,
      events: ib,
      booked: ij,
      outcome: iz,
      msg: iI
    });
  } catch {}
}
var ln = 19800000;
var un = new Set(["1A", "2A", "3A", "3E", "CC", "EC", "EA", "EV"]);
var dn = new Set(["TQ", "PT", "CK"]);
var fn = 60;
var pn = 8;
function mn(ij) {
  if (un.has(String(ij || "").toUpperCase())) {
    return 10;
  } else {
    return 11;
  }
}
function hn(ij, iz) {
  let iI = String(ij || "").trim();
  let ib = /^(\d{4})-?(\d{2})-?(\d{2})$/.exec(iI);
  if (!ib) {
    return null;
  }
  let id = Date.parse(ib[1] + "-" + ib[2] + "-" + ib[3] + "T00:00:00Z");
  if (!Number.isFinite(id)) {
    return null;
  }
  let iU = new Date(iz + ln);
  let iY = Date.UTC(iU.getUTCFullYear(), iU.getUTCMonth(), iU.getUTCDate());
  return Math.round((id - iY) / 86400000);
}
function gn(ij, iz = Date.now()) {
  if (!ij) {
    return null;
  }
  let iI = String(ij.quota || "").toUpperCase();
  if (dn.has(iI)) {
    return mn(ij.travel_class);
  }
  if (ij.is_8am_booking) {
    return 8;
  }
  let ib = hn(ij.journey_date, iz);
  if (ib != null && ib >= fn && new Date(iz + ln).getUTCHours() < pn) {
    return pn;
  } else {
    return null;
  }
}
function _n(ij, iz = Date.now()) {
  let iI = gn(ij, iz);
  if (iI == null) {
    return null;
  }
  let ib = new Date(iz + ln);
  return Date.UTC(ib.getUTCFullYear(), ib.getUTCMonth(), ib.getUTCDate(), iI, 0, 0, 0) - ln;
}
var Y = i1();
var vn = new Set(["captured", "searching", "waiting-trains", "fetching-fare", "submitting-passengers", "booked", "error", "aborted", "closed"]);
var yn = [{
  key: "web",
  label: "W1",
  icon: "language",
  tone: "chrome"
}, {
  key: "web2",
  label: "W2",
  icon: "language",
  tone: "edge"
}, {
  key: "web3",
  label: "W3",
  icon: "rocket_launch",
  tone: "brave"
}, {
  key: "web4",
  label: "W4",
  icon: "shield",
  tone: "camoufox"
}, {
  key: "web5",
  label: "W5",
  icon: "rocket_launch",
  tone: "opera"
}, {
  key: "web6",
  label: "W6",
  icon: "auto_awesome",
  tone: "comet"
}, {
  key: "web7",
  label: "W7",
  icon: "sports_esports",
  tone: "operagx"
}, {
  key: "app",
  label: "App Token",
  menuLabel: "Token",
  icon: "smartphone",
  tone: "app"
}, {
  key: "app_lite",
  label: "App Lite",
  menuLabel: "App Lite",
  icon: "flash_on",
  tone: "applite"
}, {
  key: "railone",
  label: "RailOne",
  menuLabel: "RailOne",
  icon: "train",
  tone: "railone"
}, {
  key: "direct_app",
  label: "App Phone",
  menuLabel: "Phone",
  icon: "phonelink_ring",
  tone: "appdirect"
}, {
  key: "nb",
  label: "Ghost",
  menuLabel: "Ghost",
  icon: "offline_bolt",
  tone: "nb"
}, {
  key: "app_backend",
  label: "App Premium",
  menuLabel: "App Premium",
  icon: "bolt",
  tone: "appbackend"
}, {
  key: "app_android",
  label: "Android",
  menuLabel: "Android",
  icon: "android",
  tone: "android"
}, {
  key: "disha",
  label: "TLS",
  icon: "smart_toy",
  tone: "disha"
}];
var bn = new Set(["web", "web2", "web3", "web4", "web5", "web6", "web7"]);
var xn = new Set(["app", "direct_app"]);
var Sn = {
  app: "Books with your checked tokens",
  app_lite: "Books on your device - no tokens needed",
  railone: "Books via RailOne on your device",
  direct_app: "Books with live tokens from your phone"
};
var Cn = new Set(["nb", "app_backend", "app_android", "railone"]);
var wn = {
  nb: "Ghost - no-browser web booking",
  app_backend: "App booking without tokens",
  app_android: "Android app booking",
  railone: "RailOne booking without tokens"
};
var Tn = {
  web: "Chrome",
  web2: "Edge",
  web3: "Brave",
  web4: "Firefox",
  web5: "Opera",
  web6: "Comet",
  web7: "Opera GX",
  nb: "Ghost"
};
var En = {
  nb: "nb",
  web: "chrome",
  web2: "edge",
  web3: "brave",
  web4: "camoufox",
  cf: "camoufox",
  web5: "opera",
  web7: "operagx",
  web6: "comet",
  app: "app",
  app_lite: "applite",
  railone: "railone",
  app_backend: "appbackend",
  app_android: "android",
  direct_app: "appdirect",
  disha: "disha"
};
var Dn = "Bookings open only 7:30-8:15 AM & 9:30-11:15 AM";
function On() {
  let ij = new Date(Date.now() + 19800000);
  let iz = ij.getUTCHours() * 60 + ij.getUTCMinutes();
  return iz >= 450 && iz <= 495 || iz >= 570 && iz <= 675;
}
function kn(ij) {
  if (ij == null) {
    return "";
  }
  let iz = Math.floor(ij / 60000);
  if (iz < 1) {
    return "less than a min";
  }
  if (iz < 60) {
    return iz + " min" + (iz === 1 ? "" : "s");
  }
  let iI = Math.floor(iz / 60);
  if (iI < 24) {
    return iI + " hour" + (iI === 1 ? "" : "s");
  }
  let ib = Math.floor(iI / 24);
  return ib + " day" + (ib === 1 ? "" : "s");
}
var An = [{
  v: "GN",
  label: "GN"
}, {
  v: "TQ",
  label: "TQ"
}, {
  v: "PT",
  label: "PT"
}, {
  v: "LD",
  label: "LD"
}, {
  v: "SS",
  label: "SS"
}, {
  v: "DP",
  label: "DP"
}, {
  v: "HP",
  label: "HP"
}];
var jn = [{
  v: "2S",
  label: "2S"
}, {
  v: "SL",
  label: "SL"
}, {
  v: "CC",
  label: "CC"
}, {
  v: "3E",
  label: "3E"
}, {
  v: "3A",
  label: "3A"
}, {
  v: "2A",
  label: "2A"
}, {
  v: "1A",
  label: "1A"
}, {
  v: "EC",
  label: "EC"
}, {
  v: "FC",
  label: "FC"
}];
var Mn = ["#2563eb", "#16a34a", "#d97706", "#dc2626", "#7c3aed", "#0d9488", "#db2777", "#4338ca", "#65a30d", "#ea580c"];
function Nn(ij) {
  return String(ij).padStart(2, "0");
}
function Pn() {
  let ij = new Date();
  return Nn(ij.getHours()) + ":" + Nn(ij.getMinutes()) + ":" + Nn(ij.getSeconds());
}
function Fn(ij) {
  let iz = Math.max(0, ij);
  let iI = Math.floor(iz / 1000);
  let ib = Math.floor(iz % 1000);
  return Math.floor(iI / 60) + ":" + Nn(iI % 60) + "." + String(ib).padStart(3, "0");
}
function In(ij) {
  let iz = String(ij || "");
  if (iz.length <= 2) {
    return iz;
  } else {
    return iz.slice(0, 2) + "****";
  }
}
function Ln(ij) {
  return String(ij || "").replace(/(?<!\d)(\d{2})\d{6}(\d{2})(?!\d)/g, "$1****$2");
}
function Rn(ij, iz) {
  let iI = String(iz || ij || "").toUpperCase().trim();
  if (iI) {
    if (/NOT\s*AVAILABLE|REGRET|TRAIN\s*CANCELLED|\bNA\b/.test(iI)) {
      return "unavailable";
    } else if (/^(AVL|AVAILABLE|CURR)/.test(iI)) {
      return "available";
    } else if (/^RAC\b|\bRAC\s*\d/.test(iI)) {
      return "rac";
    } else if (/^(WL|GNWL|RLWL|PQWL|RSWL)\b|\bWL\s*\d|\bWL-/.test(iI)) {
      return "wl";
    } else {
      return "unknown";
    }
  } else {
    return "unknown";
  }
}
function zn(ij) {
  if (ij) {
    if (ij.label) {
      return ij.label;
    } else {
      return [ij.gateway || ij.kind?.toUpperCase(), ij.upi_id].filter(Boolean).join(" · ");
    }
  } else {
    return "";
  }
}
var Bn = {
  phonepe: "PhonePe UPI",
  ipay: "iPay UPI",
  paytm: "Paytm UPI",
  razorpay: "Razorpay UPI",
  mobikwik: "Mobikwik UPI",
  railone: "RailOne UPI"
};
function Vn(ij) {
  try {
    return JSON.parse(ij && ij.extra || "{}");
  } catch {
    return {};
  }
}
function Hn(ij) {
  return !!ij && (ij.kind === "freecharge" || String(ij && ij.upi_id || "").toLowerCase().endsWith("@freecharge"));
}
function Un(ij) {
  let iz = Vn(ij).freechargeVia;
  if (iz === "paytm" || iz === "razorpay" || iz === "mobikwik" || iz === "phonepe" || iz === "railone") {
    return iz;
  } else {
    return "ipay";
  }
}
function Wn(ij) {
  return Vn(ij).freechargeMobile || String(ij && ij.upi_id || "").split("@")[0] || "Freecharge";
}
function Gn(ij) {
  let iz = String(ij || "");
  if (/^\d{5,}$/.test(iz)) {
    return iz.slice(0, 2) + "*".repeat(iz.length - 4) + iz.slice(-2);
  } else {
    return iz;
  }
}
function Kn(ij) {
  let iz = String(ij || "").trim().toLowerCase();
  if (iz === "ippayupi") {
    return "ipayupi";
  } else {
    return iz;
  }
}
function qn(ij) {
  return Un(ij) + "upi";
}
function Jn() {
  let [ij, iz] = (0, h.useState)(null);
  let [iI, ib] = (0, h.useState)(1);
  let [id, iU] = (0, h.useState)("");
  let iY = (0, h.useRef)("");
  (0, h.useEffect)(() => {
    iY.current = id;
  }, [id]);
  let iM = (0, h.useRef)(1);
  (0, h.useEffect)(() => {
    iM.current = iI;
  }, [iI]);
  let iP = (0, h.useRef)(null);
  (0, h.useEffect)(() => {
    iP.current = ij?.id ?? null;
  }, [ij?.id]);
  let [ih, iH] = (0, h.useState)(!1);
  let [is, iL] = (0, h.useState)(!1);
  let [il, iB] = (0, h.useState)(!1);
  let [iE, io] = (0, h.useState)(!1);
  let [ic, iQ] = (0, h.useState)(!1);
  let [iD, iw] = (0, h.useState)("");
  let [iG, ik] = (0, h.useState)("GN");
  let [iX, iv] = (0, h.useState)("");
  let [iT, iV] = (0, h.useState)(null);
  let [ia, iq] = (0, h.useState)(!1);
  let [iC, iJ] = (0, h.useState)(!1);
  let iF = (0, h.useRef)(!1);
  let [iN, iR] = (0, h.useState)(!1);
  let ig = (0, h.useRef)(!1);
  let [iK, iy] = (0, h.useState)(!1);
  let ix = (0, h.useRef)(!1);
  let [iZ, iA] = (0, h.useState)(!1);
  let iO = (0, h.useRef)(!1);
  let [im, iW] = (0, h.useState)(!1);
  let iu = (0, h.useRef)(null);
  let iS = (0, h.useRef)(null);
  (0, h.useEffect)(() => {
    if (!im) {
      return;
    }
    let b7 = (bi, bj) => !!bi && !!bi.contains(bj);
    let b8 = bi => {
      if (!b7(iu.current, bi.target) && !b7(iS.current, bi.target)) {
        iW(false);
      }
    };
    let b9 = bi => {
      if (bi.key === "Escape") {
        iW(false);
      }
    };
    document.addEventListener("mousedown", b8);
    document.addEventListener("keydown", b9);
    return () => {
      document.removeEventListener("mousedown", b8);
      document.removeEventListener("keydown", b9);
    };
  }, [im]);
  let [ip, j0] = (0, h.useState)(!1);
  let j1 = (0, h.useRef)(null);
  let j2 = (0, h.useRef)(null);
  (0, h.useEffect)(() => {
    if (!ip) {
      return;
    }
    let b7 = (bi, bj) => !!bi && !!bi.contains(bj);
    let b8 = bi => {
      if (!b7(j1.current, bi.target) && !b7(j2.current, bi.target)) {
        j0(false);
      }
    };
    let b9 = bi => {
      if (bi.key === "Escape") {
        j0(false);
      }
    };
    document.addEventListener("mousedown", b8);
    document.addEventListener("keydown", b9);
    return () => {
      document.removeEventListener("mousedown", b8);
      document.removeEventListener("keydown", b9);
    };
  }, [ip]);
  let [j3, j4] = (0, h.useState)(!1);
  let j5 = (0, h.useRef)(null);
  let j6 = (0, h.useRef)(null);
  (0, h.useEffect)(() => {
    if (!j3) {
      return;
    }
    let b7 = (bi, bj) => !!bi && !!bi.contains(bj);
    let b8 = bi => {
      if (!b7(j5.current, bi.target) && !b7(j6.current, bi.target)) {
        j4(false);
      }
    };
    let b9 = bi => {
      if (bi.key === "Escape") {
        j4(false);
      }
    };
    document.addEventListener("mousedown", b8);
    document.addEventListener("keydown", b9);
    return () => {
      document.removeEventListener("mousedown", b8);
      document.removeEventListener("keydown", b9);
    };
  }, [j3]);
  let j7 = (0, h.useRef)(!1);
  let [j8, j9] = (0, h.useState)(null);
  let [ji, jj] = (0, h.useState)(null);
  let jz = (0, h.useRef)(!1);
  let jI = (0, h.useRef)(!1);
  let [jb, jd] = (0, h.useState)(!1);
  let jU = () => {
    jz.current = !1;
    jd(!1);
    jV(null);
  };
  let [jY, jM] = (0, h.useState)(null);
  let [jP, jh] = (0, h.useState)(null);
  let [jH, js] = (0, h.useState)(null);
  let [jL, jl] = (0, h.useState)(null);
  let [, jB] = (0, h.useState)(0);
  let [jE, jo] = (0, h.useState)(null);
  let [jc, jQ] = (0, h.useState)(!1);
  let [jD, jw] = (0, h.useState)(!1);
  let [jG, jk] = (0, h.useState)(!1);
  let [jX, jv] = (0, h.useState)(!1);
  let [jT, jV] = (0, h.useState)(null);
  let [ja, jq] = (0, h.useState)(null);
  let [jC, jJ] = (0, h.useState)(null);
  let [jF, jN] = (0, h.useState)([]);
  let [jR, jg] = (0, h.useState)([]);
  let [jK, jy] = (0, h.useState)([]);
  let [jx, jZ] = (0, h.useState)(null);
  let [jA, jO] = (0, h.useState)(!1);
  let [jf, jm] = (0, h.useState)(!1);
  let [jW, ju] = (0, h.useState)(null);
  let [jS, jp] = (0, h.useState)(!1);
  let z0 = [];
  let [z1, z2] = (0, h.useState)(!1);
  let [z3, z4] = (0, h.useState)(!1);
  let z5 = z3;
  (0, h.useEffect)(() => {
    if (!z3 && z1 && !jb) {
      z2(false);
    }
  }, [z3, z1, jb]);
  let z6 = b7 => b7 === "direct_app" || b7 === "app_backend" || b7 === "app_android" || b7 === "app_lite" || b7 === "railone" ? "app" : b7;
  let z7 = yn.filter(b7 => !z0.includes(z6(b7.key)) && (!z1 || b7.key === "web" || b7.key === "web3" || b7.key === "nb") && (b7.key === "web" && z1 || b7.key === "nb" && Array.isArray(jx) && jx.includes("nb") || b7.key === "app_backend" && !0 || b7.key === "app_lite" && Array.isArray(jx) && jx.includes("app_lite") || b7.key === "railone" && Array.isArray(jx) && jx.includes("railone") || b7.key === "app_android" && !1 || !Cn.has(b7.key) && b7.key !== "app_lite" && b7.key !== "railone" && (!Array.isArray(jx) || jx.includes(b7.key)) || !Cn.has(b7.key) && b7.key !== "app_lite" && b7.key !== "railone" && jf && Array.isArray(jW) && jW.includes(b7.key)));
  let z8 = b7 => b7 !== "disha" && jf && Array.isArray(jW) && !jW.includes(b7);
  let [z9, zi] = (0, h.useState)(null);
  let zj = b7 => !Array.isArray(z9) || z9.includes(Kn(b7));
  let zz = b7 => Hn(b7) ? zj(qn(b7)) : zj(b7?.gateway);
  let [zI, zb] = (0, h.useState)("");
  let [zd, zU] = (0, h.useState)(!1);
  let [zY, zM] = (0, h.useState)(!1);
  let [zP, zh] = (0, h.useState)(!1);
  let [zH, zs] = (0, h.useState)(!1);
  let [zL, zl] = (0, h.useState)(!1);
  let [zB, zE] = (0, h.useState)(!1);
  let [zo, zc] = (0, h.useState)({
    msg: "Loading...",
    kind: ""
  });
  let [zQ, zD] = (0, h.useState)(Pn());
  let [zw, zG] = (0, h.useState)(null);
  let [zk, zX] = (0, h.useState)(!1);
  let [zv, zT] = (0, h.useState)(!1);
  let [zV, za] = (0, h.useState)("");
  let [zq, zC] = (0, h.useState)(() => new Set());
  let [zJ, zF] = (0, h.useState)(!1);
  let [zN, zR] = (0, h.useState)(null);
  let [zg, zK] = (0, h.useState)("");
  let [zy, zx] = (0, h.useState)(!1);
  let [zZ, zA] = (0, h.useState)(0);
  let [, zO] = (0, h.useState)(0);
  let [zf, zm] = (0, h.useState)(!1);
  let [zW, zu] = (0, h.useState)(null);
  let [zS, zp] = (0, h.useState)(null);
  let [I0, I1] = (0, h.useState)(null);
  let [I2, I3] = (0, h.useState)(null);
  let [I4, I5] = (0, h.useState)(null);
  let [I6, I7] = (0, h.useState)(null);
  let [I8, I9] = (0, h.useState)("");
  let [Ii, Ij] = (0, h.useState)("");
  let [Iz, II] = (0, h.useState)(null);
  let [Ib, Id] = (0, h.useState)(null);
  let [IU, IY] = (0, h.useState)("");
  let [IM, IP] = (0, h.useState)(0);
  (0, h.useEffect)(() => {
    if (!Ib) {
      return;
    }
    let b7 = () => IP(Math.max(0, Math.ceil((Ib.expiresAt - Date.now()) / 1000)));
    b7();
    let b8 = setInterval(b7, 500);
    return () => clearInterval(b8);
  }, [Ib]);
  let [Ih, IH] = (0, h.useState)(null);
  let [Is, IL] = (0, h.useState)(!1);
  let [Il, IB] = (0, h.useState)(0);
  let [IE, Io] = (0, h.useState)(null);
  let [Ic, IQ] = (0, h.useState)(null);
  let ID = i9();
  function Iw(b7) {
    if (!b7) {
      return;
    }
    iz(b7);
    let b8 = b7.slot || 1;
    ib(b8);
    if (b8 === 1 && b7.irctc_id != null) {
      iU(String(b7.irctc_id));
    }
    if (b7.bank_id != null) {
      iw(String(b7.bank_id));
    }
    if (b7.quota) {
      ik(b7.quota);
    }
    if (b7.travel_class) {
      iv(b7.travel_class);
    }
    if (b7.proxy_id != null) {
      zb(String(b7.proxy_id));
    }
  }
  let IG = (b7, b8) => {
    if (!ij?.id) {
      return;
    }
    let b9 = b8 === "" ? null : b7 === "quota" || b7 === "travel_class" ? b8 : Number(b8);
    try {
      window.api.tickets.update(ij.id, {
        [b7]: b9
      });
    } catch {}
  };
  (0, h.useEffect)(() => {
    let b7 = !1;
    let b8 = bi => {
      if (!b7) {
        jZ(Array.isArray(bi?.methods) ? bi.methods : null);
        jO(!!bi?.nb_development || false);
        zi(Array.isArray(bi?.payment_gateways) ? bi.payment_gateways : null);
        jm(!!bi?.is_demo);
        ju(Array.isArray(bi?.demo_methods) ? bi.demo_methods : null);
        jp(!!bi?.allow_anytime);
        z4(!!bi?.fast_mode);
      }
    };
    window.api.settings?.get().then(b8).catch(() => {});
    let b9 = window.api.settings?.onChanged?.(b8);
    return () => {
      b7 = !0;
      if (b9) {
        b9();
      }
    };
  }, []);
  (0, h.useEffect)(() => {
    let b7 = !0;
    let b8 = async () => {
      let bi;
      try {
        bi = await window.api.dailyPass.status();
      } catch {
        bi = null;
      }
      if (b7) {
        if (bi && bi.paid) {
          IL(true);
          IB(Number(bi.data && bi.data.validUntilUnix) || 0);
        } else {
          IL(false);
          IB(0);
        }
      }
    };
    b8();
    let b9 = window.api.dailyPass.onChanged ? window.api.dailyPass.onChanged(b8) : null;
    return () => {
      b7 = !1;
      if (b9) {
        b9();
      }
    };
  }, []);
  let Ik = 10000;
  let IX = (0, h.useRef)(0);
  let Iv = (0, h.useRef)(null);
  let [IT, IV] = (0, h.useState)(0);
  let Ia = () => {
    IX.current = Date.now() + Ik;
    IV(Math.ceil(Ik / 1000));
    if (Iv.current) {
      clearInterval(Iv.current);
    }
    Iv.current = setInterval(() => {
      let b7 = Math.ceil((IX.current - Date.now()) / 1000);
      if (b7 <= 0) {
        clearInterval(Iv.current);
        Iv.current = null;
        IV(0);
      } else {
        IV(b7);
      }
    }, 500);
  };
  (0, h.useEffect)(() => () => {
    if (Iv.current) {
      clearInterval(Iv.current);
    }
  }, []);
  let Iq = async () => {
    if (Date.now() < IX.current) {
      return Is;
    }
    let b7;
    try {
      b7 = await window.api.dailyPass.status();
    } catch {
      b7 = null;
    }
    let b8 = !!b7 && !!b7.paid;
    IL(b8);
    IB(b8 && Number(b7.data && b7.data.validUntilUnix) || 0);
    if (!b8) {
      Ia();
    }
    return b8;
  };
  (0, h.useEffect)(() => {
    if (!jX) {
      return;
    }
    let b7 = !0;
    window.api.web6?.browserInfo?.().then(b8 => {
      if (b7) {
        jq(b8 || {});
      }
    }).catch(() => {});
    return () => {
      b7 = !1;
    };
  }, [jX]);
  let IC = async (b7, b8) => {
    if (ja && ja[b7] === !1) {
      try {
        await window.api.web6.download(b7);
      } catch {}
      ID.show(b8 + " isn't installed - opening the download page");
      return;
    }
    jv(null);
    jV(b7);
    Ig("web6", {
      browserChoice: b7
    });
  };
  (0, h.useEffect)(() => {
    let b7 = !1;
    (async () => {
      let [b8, b9, bi, bj] = await Promise.all([window.api.mini.getTicket(), window.api.irctc.listActive(), window.api.banks.listActive(), window.api.proxies.active()]);
      if (!b7) {
        jN(b9 || []);
        jg(bi || []);
        jy(bj || []);
        if (!b8) {
          zc({
            msg: "No ticket data",
            kind: "error"
          });
          return;
        }
        Iw(b8);
        zc({
          msg: "Ready · Standby",
          kind: "ready"
        });
      }
    })();
    return () => {
      b7 = !0;
    };
  }, []);
  (0, h.useEffect)(() => {
    let b7 = window.api.tickets.onChanged(async () => {
      let b8 = await window.api.mini.getTicket();
      if (b8) {
        Iw(b8);
      }
    });
    return () => b7?.();
  }, []);
  (0, h.useEffect)(() => {
    let b7 = window.api.irctc.onChanged(async () => {
      let bi = (await window.api.irctc.listActive()) || [];
      jN(bi);
      let bj = iY.current;
      if (bj && !bi.some(bz => String(bz.id) === String(bj)) && (iU(""), iM.current === 1 && iP.current)) {
        try {
          window.api.tickets.update(iP.current, {
            irctc_id: null
          });
        } catch {}
      }
    });
    let b8 = window.api.banks.onChanged(async () => {
      jg((await window.api.banks.listActive()) || []);
    });
    let b9 = window.api.proxies.onChanged(async () => {
      jy((await window.api.proxies.active()) || []);
    });
    return () => {
      b7?.();
      b8?.();
      b9?.();
    };
  }, []);
  (0, h.useEffect)(() => {
    let b7 = setInterval(() => zD(Pn()), 1000);
    return () => clearInterval(b7);
  }, []);
  (0, h.useEffect)(() => {
    if (!jL) {
      return;
    }
    let b7 = setInterval(() => {
      if (Date.now() >= jL) {
        jl(null);
      } else {
        jB(b8 => b8 + 1);
      }
    }, 33);
    return () => clearInterval(b7);
  }, [jL]);
  (0, h.useEffect)(() => {
    if (!jP) {
      return;
    }
    let b7 = setInterval(() => {
      if (Date.now() >= jP) {
        jh(null);
      } else {
        jB(b8 => b8 + 1);
      }
    }, 33);
    return () => clearInterval(b7);
  }, [jP]);
  let [, IJ] = (0, h.useState)(0);
  (0, h.useEffect)(() => {
    if (!Ih || !Ih.qrExpiresMs) {
      return;
    }
    let b7 = setInterval(() => {
      if (Date.now() >= Ih.qrExpiresMs) {
        try {
          window.api.booking.cancelQr({
            sessionKey: ij?.id + "_" + iI
          });
        } catch {}
        IH(null);
      } else {
        IJ(b8 => b8 + 1);
      }
    }, 1000);
    return () => clearInterval(b7);
  }, [Ih?.qrExpiresMs]);
  (0, h.useEffect)(() => {
    if (!zy) {
      return;
    }
    let b7 = setInterval(() => zO(b8 => b8 + 1), 1000);
    return () => clearInterval(b7);
  }, [zy]);
  (0, h.useEffect)(() => {
    let b7 = window.api.mini.onPreviewGateway?.(b8 => {
      I9("");
      Ij(Array.isArray(b8.upiOptions) && b8.upiOptions[0] && b8.upiOptions[0].vpa || "");
      I7(b9 => b9 ? null : {
        msg: "",
        failedLabel: "IRCTC iPay QR",
        amount: 31.8,
        upiOptions: Array.isArray(b8.upiOptions) ? b8.upiOptions : []
      });
    });
    return () => {
      try {
        if (b7) {
          b7();
        }
      } catch {}
    };
  }, []);
  (0, h.useEffect)(() => window.api.mini.onPreviewBooked(() => {
    IQ(b7 => b7 ? null : {
      pnr: "8505123456",
      booking: {
        trainNumber: "13052",
        trainName: "NETAJI EXPRESS"
      },
      amount: "31.80",
      method: "app",
      railone: !0,
      paymentMethod: "RailOneUPI",
      bookedAt: new Date().toISOString(),
      ptr: !0,
      preview: !0
    });
  }), []);
  (0, h.useEffect)(() => {
    let b7 = window.api.mini.onSibling(({
      open: b8,
      siblingIrctcId: b9
    }) => {
      zT(!!b8);
      za(b8 && b9 != null ? String(b9) : "");
      if (b8) {
        zF(true);
      }
    });
    return () => b7?.();
  }, []);
  (0, h.useEffect)(() => {
    let b7 = window.api.mini.onAccountsInUse?.(({
      inUse: b8
    }) => {
      zC(new Set((b8 || []).map(String)));
    });
    return () => b7?.();
  }, []);
  (0, h.useEffect)(() => {
    if (ij?.id) {
      try {
        window.api.mini.setIrctc(ij.id, iI, id ? Number(id) : null);
      } catch {}
    }
  }, [ij?.id, iI, id]);
  let IF = (0, h.useRef)(null);
  let IN = (0, h.useRef)(!1);
  (0, h.useEffect)(() => {
    IF.current &&= (clearTimeout(IF.current), null);
    IN.current = !1;
    if (!jb || ij?.id == null) {
      return;
    }
    let b7 = ij.id + "_" + iI;
    let b8 = null;
    try {
      b8 = _n(ij);
    } catch {}
    if (b8 == null) {
      sn(b7);
      return;
    }
    let b9 = b8 - 30000 - Date.now();
    if (b9 <= 0) {
      IN.current = !0;
      return;
    }
    IF.current = setTimeout(() => sn(b7), b9);
  }, [jb, ij?.id, iI]);
  (0, h.useEffect)(() => () => {
    if (IF.current) {
      clearTimeout(IF.current);
    }
    cn({
      booked: !1,
      outcome: "window-closed"
    });
  }, []);
  (0, h.useEffect)(() => {
    if (iI > 1) {
      zF(true);
    }
  }, [iI]);
  (0, h.useEffect)(() => {
    if (!ij) {
      return;
    }
    let b7 = ij.id + "_" + iI;
    let b8 = {
      "awaiting-extension": "",
      "awaiting-cookies": "",
      "cookies-received": "success",
      "web2-warmup-mode": "",
      "web2-warmup-captured": "success",
      "web2-warmup-saved": "success",
      "web2-warmup-invalidated": "error",
      warmed: "",
      launching: "",
      ready: "ready",
      capturing: "",
      captured: "success",
      "waiting-trains": "",
      searching: "",
      "train-not-found": "error",
      "fetching-fare": "",
      "fare-result": "success",
      "boarding-check": "",
      "boarding-invalid": "error",
      "submitting-passengers": "",
      "confirm-max-fare": "",
      "confirm-wl": "error",
      "gateway-switch": "error",
      "confirm-station-switch": "",
      "confirm-date-switch": "error",
      "avl-update": "",
      "captcha-required": "",
      "captcha-solving": "",
      "captcha-fallback-manual": "",
      "submitting-captcha": "",
      "addon-result": "success",
      "payment-init": "",
      "payment-redirecting": "",
      "phonepe-exchange": "",
      "phonepe-key": "",
      "phonepe-details": "",
      "qr-ready": "success",
      "payment-completed": "success",
      "bank-response": "pulse",
      "fetching-pnr": "pulse",
      booked: "success",
      aborted: "error",
      closed: "ready",
      "already-running": "",
      error: "error"
    };
    let b9 = window.api.booking.onEvent(bi => {
      if (bi.sessionKey !== b7 || jI.current && !["payment-completed", "fetching-pnr", "booked", "error", "aborted", "closed"].includes(bi.type)) {
        return;
      }
      if (IN.current && vn.has(bi.type)) {
        IN.current = false;
        sn(b7);
      }
      if (bi.type === "web1-fallback") {
        jJ({
          nextTokenId: bi.nextTokenId,
          remaining: bi.remaining
        });
        return;
      }
      if (bi.type === "manual-login-ready") {
        io(!0);
        return;
      }
      let bj = b8[bi.type] ?? "";
      if (bi.flash) {
        bj = "pulse";
      }
      let bz = IK(iT);
      if (bi.type === "closed") {
        zc({
          msg: "Ready · Standby",
          kind: bj
        });
      } else if (bi.msg != null && bi.msg !== "") {
        zc({
          msg: bz + " · " + bi.msg,
          kind: bj
        });
      }
      if (bi.type === "ready" && bi.flash) {
        iH(true);
        iB(!!bi.waitForDone);
        io(false);
        iQ(false);
      } else if (["captured", "searching", "fetching-fare", "fare-result", "boarding-check", "submitting-passengers", "qr-ready", "booked", "aborted", "error", "closed", "launching"].includes(bi.type)) {
        iH(false);
      }
      if (bi.type === "captured") {
        let bI = String(bi.msg || "");
        if (/blocked|retry|again|expired|unable|high.?load|throttl|denied|not completed|fail/i.test(bI)) {
          js("retry");
        } else if (/logging in|login via|signing in/i.test(bI)) {
          js("in");
        } else {
          js("done");
        }
      } else if (bi.type === "searching" || bi.type === "fetching-fare" || bi.type === "fare-result" || bi.type === "boarding-check" || bi.type === "submitting-passengers" || bi.type === "avl-update" || bi.type === "addon-result" || bi.type === "payment-init" || bi.type === "qr-ready" || bi.type === "booked") {
        js("done");
      } else if (bi.type === "launching" || bi.type === "ready" || bi.type === "closed" || bi.type === "aborted" || bi.type === "error") {
        js(null);
      }
      if (bi.type === "waiting-trains" && typeof bi.targetMs == "number") {
        jh(bi.targetMs);
      } else if (bi.type === "searching" || bi.type === "fare-result" || bi.type === "matched" || bi.type === "booked" || bi.type === "error" || bi.type === "aborted" || bi.type === "closed") {
        jh(null);
      }
      if (bi.type === "submitting-passengers" && bi.paxWait && typeof bi.targetMs == "number") {
        jl(bi.targetMs);
      } else if (bi.type !== "submitting-passengers") {
        jl(null);
      }
      if ((bi.type === "fare-result" || bi.type === "avl-update") && bi.avl) {
        zG(bi.avl);
      }
      if (bi.type === "captcha-required") {
        zu(bi.label || null);
        zp(bi.subtitle || null);
        if (bi.mobile) {
          zm(true);
          zx(false);
          zR(null);
        } else if (bi.otp) {
          zm(false);
          zx(true);
          zR(null);
          zA(Date.now() + (Number(bi.resendTime) || 30) * 1000);
        } else {
          zm(false);
          zR(bi.captcha);
          zx(false);
        }
        zK("");
      }
      bi.type;
      if (bi.type === "confirm-max-fare") {
        I1({
          amount: bi.amount,
          maxFare: bi.maxFare
        });
      }
      if (bi.type === "confirm-wl") {
        I3({
          status: bi.status
        });
      }
      if (bi.type === "gateway-switch") {
        IH(null);
      }
      if (bi.type === "gateway-switch") {
        I5({
          failedLabel: bi.failedLabel,
          reason: bi.reason,
          options: Array.isArray(bi.options) ? bi.options : []
        });
      }
      if (bi.type === "gateway-choice") {
        I7({
          msg: bi.msg,
          failedLabel: bi.failedLabel,
          amount: bi.amount,
          upiOptions: Array.isArray(bi.upiOptions) ? bi.upiOptions : []
        });
        I9("");
        Ij(Array.isArray(bi.upiOptions) && bi.upiOptions[0] && bi.upiOptions[0].vpa || "");
      }
      if (bi.type === "payment-redirecting" || bi.type === "qr-ready" || bi.type === "bank-response") {
        I7(null);
        I5(null);
      }
      if (bi.type === "payment-init" || bi.type === "error" || bi.type === "aborted" || bi.type === "booked") {
        I5(null);
      }
      if (bi.type === "confirm-station-switch") {
        II({
          realFrom: bi.realFrom,
          realTo: bi.realTo,
          from: bi.from,
          to: bi.to,
          status: bi.status
        });
      }
      if (bi.type === "confirm-date-switch") {
        Id({
          msg: bi.msg,
          date: bi.date,
          expiresAt: bi.expiresAt || Date.now() + 60000
        });
        IY(bi.date || "");
      }
      if (bi.type === "qr-ready") {
        Io(null);
        IH({
          qrCode: bi.qrCode,
          amount: bi.amount,
          fromCode: bi.fromCode,
          toCode: bi.toCode,
          qrExpiresMs: bi.qrExpiresMs || null,
          paymentMethod: bi.paymentMethod || "QR",
          phase: "waiting",
          shownAt: Date.now()
        });
      }
      if (bi.type === "bank-response" && bi.payConfirming) {
        IH(bb => bb && {
          ...bb,
          phase: "confirming"
        });
      }
      if (bi.type === "qr-pending-confirm") {
        Io({
          winnerSlot: bi.winnerSlot,
          collect: !!bi.collect,
          paid: !!bi.paid
        });
      }
      if (bi.type === "aborted" || bi.type === "error") {
        zR(null);
        zx(false);
        zm(false);
        I1(null);
        I3(null);
        IH(null);
        Io(null);
        I7(null);
        Id(null);
      }
      if (bi.type === "aborted" || bi.type === "closed") {
        jj(null);
      }
      if (bi.type === "aborted" || bi.type === "closed" || bi.type === "error" || bi.type === "booked") {
        jU();
      }
      if (bi.type === "booked" || bi.type === "error" || bi.type === "aborted") {
        let bb = bi.type === "booked";
        let bd = bi.type;
        let bU = bi.msg;
        setTimeout(() => cn({
          booked: bb,
          outcome: bd,
          msg: bU
        }), 800);
      }
      if (bi.type === "booked") {
        zR(null);
        zx(false);
        zm(false);
        I1(null);
        I3(null);
        IH(null);
        Io(null);
        I7(null);
        Id(null);
        if (bi.pnr) {
          IQ({
            pnr: bi.pnr,
            booking: bi.booking,
            amount: bi.amount,
            method: /^app(-|$)/.test(String(bi.method || "")) ? "app" : bi.method,
            direct: bi.method === "app-direct",
            backend: bi.method === "app-premium",
            android: bi.method === "app-android",
            lite: bi.method === "app-lite",
            ipMode: bi.ipMode,
            dMode: bi.dMode,
            aMode: bi.aMode,
            paymentMethod: bi.paymentMethod,
            browser: bi.browser,
            qrCode: bi.qrCode,
            bookedAt: bi.bookedAt,
            ptr: bi.ptr,
            slotIp: bi.slotIp
          });
        }
      }
      if (bi.type === "payment-completed") {
        IH(null);
      }
    });
    return () => b9?.();
  }, [ij?.id, iI, iT]);
  (0, h.useEffect)(() => {
    if (iT !== "web") {
      return;
    }
    window.api.bridge.state().then(b8 => {
      if (b8.connected) {
        zc(b9 => b9.msg === "Ready · Standby" ? {
          msg: "Ready · Extension connected",
          kind: "ready"
        } : b9);
      }
    }).catch(() => {});
    let b7 = window.api.bridge.onEvent(b8 => {
      zc(b9 => String(b9.msg || "").startsWith("Ready") ? b8.type === "connected" ? {
        msg: "Ready · Extension connected",
        kind: "ready"
      } : b8.type === "disconnected" ? {
        msg: "Ready · Extension disconnected",
        kind: "ready"
      } : b9 : b9);
    });
    return () => b7?.();
  }, [iT]);
  (0, h.useEffect)(() => {
    if (!ij) {
      return;
    }
    let b7 = !1;
    zX(!0);
    zG(null);
    window.api.trains.availability({
      trainNumber: ij.train_number,
      from: ij.from_code,
      to: ij.to_code,
      journeyDate: ij.journey_date,
      classes: [ij.travel_class],
      quota: iG
    }).then(({
      ok: b8,
      byClass: b9
    }) => {
      if (b7) {
        return;
      }
      let bi = b8 && b9 ? b9[ij.travel_class] : null;
      zG(bi ? {
        label: bi,
        status: bi
      } : null);
    }).catch(() => {}).finally(() => {
      if (!b7) {
        zX(false);
      }
    });
    return () => {
      b7 = !0;
    };
  }, [ij?.id, iG]);
  let IR = async b7 => {
    if (!jS && !On()) {
      zc({
        msg: Dn,
        kind: ""
      });
      return;
    }
    if (IA) {
      ID.show("This IRCTC account is already selected in another window - pick a different one");
      return;
    }
    {
      let b8 = jR.find(bj => String(bj?.id) === String(iD));
      let b9 = String(b8?.gateway || "").toUpperCase();
      let bi = b9 === "RAILONEQR" || b9 === "RAILONEUPI";
      if (b7 === "railone" && b9 && !bi) {
        ID.show("RailOne works only with RailOneQR or RailOneUPI. Pick one of those in Payments.");
        return;
      }
      if (b7 !== "railone" && bi) {
        ID.show("RailOneQR / RailOneUPI work only with the RailOne method. Pick a different payment gateway in Payments.");
        return;
      }
    }
    if (b7 === "nb") {
      let bj = "Ghost";
      if ((await window.api.showDialog({
        type: "warning",
        message: "Book with " + bj + "?",
        detail: bj + " is a Premium method and is still being tested - it can fail at the gate. Do NOT depend on it 100%; always run another pair on a proven method (Web 2 / Web 3 / Web 5) as backup.\n\nHindi: Ye Premium method abhi testing mein hai aur fail ho sakta hai. Ispar 100% depend na karein - backup ke liye doosri pair hamesha kisi proven method (Web 2 / 3 / 5) par chalayein.\n\nContinue?",
        buttons: ["Continue", "Cancel"],
        defaultId: 1,
        cancelId: 1
      })) !== 0) {
        return;
      }
    }
    if ((b7 === "app_backend" || b7 === "nb") && !Is && !(await Iq())) {
      ID.show("Premium not active - contact support for activation");
      return;
    }
    jj(En[b7] || null);
    if (b7 === "nb") {
      return Ig("nb");
    }
    if (b7 === "web") {
      if (z1) {
        return Ig("web");
      }
      try {
        jo({
          status: (await window.api.tokens.status()) || {
            exists: !1,
            valid: !1
          }
        });
      } catch {
        jo({
          status: {
            exists: !1,
            valid: !1
          }
        });
      }
      return;
    }
    if (b7 === "web2") {
      return Ig("web2");
    }
    if (b7 === "web3") {
      if (z1) {
        return Ig("web3");
      }
      try {
        if ((await window.api.web3.profileExists({
          ticketId: ij?.id,
          slot: iI,
          irctcId: id ? Number(id) : null
        }))?.exists) {
          jQ(!0);
          return;
        }
      } catch {}
      return Ig("web3");
    }
    if (b7 === "web5") {
      if (z1) {
        return Ig("web5");
      }
      try {
        if ((await window.api.web5.profileExists({
          ticketId: ij?.id,
          slot: iI,
          irctcId: id ? Number(id) : null
        }))?.exists) {
          jw(!0);
          return;
        }
      } catch {}
      return Ig("web5");
    }
    if (b7 === "web7") {
      try {
        if ((await window.api.web7.profileExists({
          ticketId: ij?.id,
          slot: iI,
          irctcId: id ? Number(id) : null
        }))?.exists) {
          jk(!0);
          return;
        }
      } catch {}
      return Ig("web7");
    }
    if (b7 === "web6") {
      jv(!0);
      return;
    }
    if (b7 === "web4") {
      return Ig("cf");
    }
    if (b7 === "disha") {
      return Ig("disha");
    }
    if (b7 === "app" || b7 === "direct_app" || b7 === "app_backend" || b7 === "app_android" || b7 === "app_lite" || b7 === "railone") {
      if (!ij || jz.current) {
        return;
      }
      jz.current = !0;
      jI.current = !1;
      jd(!0);
      let bz = b7 === "direct_app";
      let bI = b7 === "app_android";
      let bb = b7 === "app_lite";
      let bd = b7 === "railone";
      let bU = b7 === "app_backend" || bI;
      iq(bz);
      j7.current = bz;
      iJ(bU);
      iF.current = bU;
      iR(bI);
      ig.current = bI;
      iy(bb);
      ix.current = bb;
      iA(bd);
      iO.current = bd;
      iV("app");
      let bY = bI ? "Android" : bU ? "App Premium" : bb ? "App Lite" : bd ? "RailOne" : bz ? "App Phone" : "App Token";
      zc({
        msg: bY + " · Starting...",
        kind: ""
      });
      try {
        let bM = await window.api.app.start({
          tokenPriority: bz ? "live" : "server",
          appMode: bb ? "lite" : bd ? "railone" : bU ? "backend" : "local",
          backendFootprint: bI ? "android" : null,
          ticketId: ij.id,
          slot: iI,
          irctcId: id ? Number(id) : null,
          bankId: iD ? Number(iD) : null,
          proxyId: zI ? Number(zI) : "home"
        });
        if (bM?.needPhone) {
          zc({
            msg: "App Phone · Connect your phone (Live Token app) to start",
            kind: ""
          });
          ID.show("Connect your phone first - open the Live Token app and pair it from the Live Tokens tab");
          jU();
        } else if (bM?.ok) {
          if (bM.pnr) {
            IQ(bP => ({
              ...(bP || {}),
              pnr: bM.pnr,
              booking: bM.booking,
              amount: bM.amount,
              method: "app",
              direct: bz,
              backend: bU,
              android: bI,
              lite: bb,
              railone: bd,
              paymentMethod: bM.paymentMethod || bP && bP.paymentMethod || "IRCTC iPay QR",
              bookedAt: bP && bP.bookedAt || new Date().toISOString()
            }));
          }
        } else {
          zc({
            msg: bY + " · " + (bM?.error || "Failed"),
            kind: "error"
          });
          jU();
        }
      } catch (bP) {
        zc({
          msg: bY + " · " + (bP?.message || "error"),
          kind: "error"
        });
        jU();
      }
      return;
    }
    zc({
      msg: (yn.find(bh => bh.key === b7)?.label || b7) + " · Booking...",
      kind: ""
    });
    console.log("[mini] start booking method:", b7, "slot:", iI);
  };
  async function Ig(b7, b8 = {}) {
    if (!ij) {
      return;
    }
    if (!jS && !On()) {
      zc({
        msg: Dn,
        kind: ""
      });
      return;
    }
    if (IA) {
      ID.show("This IRCTC account is already selected in another window - pick a different one");
      return;
    }
    if (jz.current) {
      return;
    }
    jz.current = !0;
    jI.current = !1;
    jd(!0);
    let b9 = IK(b7);
    iV(b7);
    zc({
      msg: b9 + " · Launching...",
      kind: ""
    });
    let bi = await window.api.booking.start({
      ticketId: ij.id,
      slot: iI,
      method: b7,
      quota: iG,
      bankId: iD ? Number(iD) : null,
      irctcId: id ? Number(id) : null,
      proxyId: zI ? Number(zI) : null,
      submitProxy: zd && b7 === "web",
      delayMode: zY,
      apiMode: b7 !== "nb" && zH,
      clientIp: b7 !== "nb" && zP,
      beta: b7 !== "nb" && zL,
      ptr: z1 && (b7 === "web" || b7 === "web2" || b7 === "web3" || b7 === "web5"),
      ...b8
    });
    if (bi?.ok === false && bi.error) {
      zc({
        msg: b9 + " · " + bi.error,
        kind: "error"
      });
      jU();
    }
  }
  function IK(b7) {
    if (b7 === "nb") {
      return "Ghost";
    } else if (b7 === "web2") {
      return "W2";
    } else if (b7 === "web3") {
      return "W3";
    } else if (b7 === "web4" || b7 === "cf") {
      return "W4";
    } else if (b7 === "web5") {
      return "W5";
    } else if (b7 === "web7") {
      return "W7";
    } else if (b7 === "web6") {
      return "W6";
    } else if (b7 === "app") {
      if (ig.current) {
        return "Android";
      } else if (iF.current) {
        return "App Premium";
      } else if (ix.current) {
        return "App Lite";
      } else if (iO.current) {
        return "RailOne";
      } else if (j7.current) {
        return "App Phone";
      } else {
        return "App Token";
      }
    } else if (b7 === "direct_app") {
      return "App Phone";
    } else if (b7 === "app_backend") {
      return "App Premium";
    } else if (b7 === "app_lite") {
      return "App Lite";
    } else if (b7 === "app_android") {
      return "Android";
    } else if (b7 === "disha") {
      return "Disha";
    } else {
      return "W1";
    }
  }
  let Iy = async () => {
    jI.current = !0;
    Io(null);
    IH(null);
    I7(null);
    I5(null);
    zc({
      msg: "Payment stopped",
      kind: "error"
    });
    jj(null);
    try {
      if (ij) {
        await window.api.booking.stop({
          ticketId: ij.id,
          slot: iI
        });
      }
    } catch {
      jI.current = !1;
      zc({
        msg: "Could not stop payment - try Stop again",
        kind: "error"
      });
      return;
    }
    jU();
  };
  let Ix = () => {
    if (jb && !Ic) {
      Iy();
      return;
    }
    window.api.mini.closeMe();
  };
  let IZ = async () => {
    let b7 = await window.api.mini.pair();
    if (b7?.full) {
      ID.show("All " + (b7.max || 3) + " windows are already open");
    } else if (b7?.alreadyOpen) {
      ID.show("Paired window is already open");
    }
  };
  let IA = !!id && (!!zv && !!zV && String(id) === zV || !!zq.has(String(id)));
  let IO = (0, h.useMemo)(() => Rn(zw?.label, zw?.status), [zw]);
  let If = ij ? zv ? ij.name + " - " + iI : ij.name : "-";
  let Im = zv && ij ? Mn[ij.id % Mn.length] : null;
  let IW = iT === "cf" ? "web4" : iT === "app" && iN ? "app_android" : iT === "app" && iC ? "app_backend" : iT === "app" && iK ? "app_lite" : iT === "app" && iZ ? "railone" : iT === "app" && ia ? "direct_app" : iT;
  let Iu = jb && IW ? z7.filter(b7 => b7.key === IW) : null;
  let IS = Iu && Iu.length ? Iu : z7;
  let Ip = IS.filter(b7 => bn.has(b7.key));
  let b0 = !jb && Ip.length > 1;
  let b1 = IS.filter(b7 => xn.has(b7.key));
  let b2 = !jb && b1.length > 1;
  let b3 = IS.filter(b7 => Cn.has(b7.key));
  let b4 = !jb && b3.length > 1;
  let b5 = [];
  for (let b7 of IS) {
    let b8 = b0 && bn.has(b7.key) ? "__web" : b2 && xn.has(b7.key) ? "__app" : b4 && Cn.has(b7.key) ? "__premium" : null;
    if (b8) {
      if (!b5.some(b9 => b9.key === b8)) {
        b5.push({
          key: b8
        });
      }
    } else {
      b5.push(b7);
    }
  }
  let b6 = (b9, bi) => {
    let bj = z8(b9.key);
    let bz = Cn.has(b9.key) && !Is && !bj;
    let bI = b9.key === "web6" && jT;
    let bb = bI === "chrome" ? "chrome" : bI === "chromium" ? "chromium" : b9.tone;
    let bd = bI === "chrome" ? "Chrome" : bI === "chromium" ? "Chromium" : bI === "comet" ? "Comet" : bI === "vivaldi" ? "Vivaldi" : (bi === "app" || bi === "premium") && b9.menuLabel ? b9.menuLabel : b9.label;
    let bU = bj ? <span className="material-icons mini-method-pro" aria-hidden="true">workspace_premium</span> : bI === "chrome" || bI === "chromium" ? <_Component size={16} /> : bI === "comet" ? <_Component2 size={16} /> : bI === "vivaldi" ? <_Component3 size={16} /> : b9.key === "direct_app" ? <span className="mini-live-dot" aria-hidden="true" /> : <_Component4 method={b9.key} size={16} />;
    return <button className={bi ? "mini-method mini-web-item" : "mini-method"} role={bi ? "menuitem" : undefined} title={bi === "app" ? Sn[b9.key] : bi === "premium" ? wn[b9.key] : bi ? Tn[b9.key] : undefined} data-tone={bb} data-locked={bj ? "1" : undefined} data-pass={bz ? "locked" : Cn.has(b9.key) && Is ? "active" : undefined} data-busy={jb ? "1" : undefined} disabled={jb} onClick={async () => {
      if (bi) {
        j0(false);
        iW(false);
        j4(false);
      }
      if (bj) {
        zc({
          msg: b9.label + " is a Pro feature - upgrade to unlock",
          kind: ""
        });
        return;
      }
      if (bz && !(await Iq())) {
        ID.show("Premium not active - contact support for activation");
        return;
      }
      IR(b9.key);
    }} key={b9.key}><span className="mini-method-inner">{bU}{bd}{bz && <span className="material-icons mini-method-lock" aria-hidden="true">lock</span>}</span></button>;
  };
  return <div className="mini-shell" data-active-tone={ji || undefined}><header className="mini-header drag-region"><div className="mini-name" title={If}>{If}</div><button className={"mini-pair-btn no-drag " + (zv ? "is-paired" : "")} style={Im ? {
        "--pair-color": Im
      } : undefined} title={zv ? "Open / focus the next paired window (up to 5)" : "Open paired window"} onClick={IZ}><span className="material-icons">call_split</span><span className="mini-pair-label">{zv ? "PAIR " + iI : "PAIR"}</span></button><button className="mini-close no-drag" title="Close" onClick={Ix}><span className="material-icons">close</span></button></header>{(() => {
      let b9 = jP ? jP - Date.now() : null;
      let bi = b9 !== null && b9 > 0;
      let bj = jL ? jL - Date.now() : null;
      let bz = bj !== null && bj > 0;
      let bI = IK(iT);
      let bb = zo.msg;
      if (bz) {
        bb = bI + " · Submit passenger · " + (bj / 1000).toFixed(3) + "s";
      } else if (bi) {
        bb = jH === "in" || jH === "retry" ? zo.msg : jH === "done" ? bI + " · Logged In · Starting in " + Fn(b9) : bI + " · Starting in " + Fn(b9);
      }
      return <div className={"mini-status is-" + (zo.kind || "idle")} title={bb}>{bb}</div>;
    })()}<div className="mini-journey"><div className="mini-route"><span className="mini-chip mini-chip-train">{ij?.train_number || "-"}</span><span className="mini-station">{ij?.from_code || "-"}</span><span className="material-icons mini-arrow">east</span><span className="mini-station">{ij?.to_code || "-"}</span><span className="mini-date-chip">{i8(ij?.journey_date)}</span></div><div className="mini-meta"><select className="mini-select mini-meta-class" value={iX} onChange={b9 => {
          iv(b9.target.value);
          IG("travel_class", b9.target.value);
        }} title="Travel class for this booking">{jn.map(b9 => <option value={b9.v} key={b9.v}>{b9.label}</option>)}</select><select className={"mini-select mini-meta-irctc rec-mask" + (IA ? " mini-select-error" : "")} value={id} onFocus={() => j9("irctc")} onBlur={() => j9(b9 => b9 === "irctc" ? null : b9)} onChange={b9 => {
          iU(b9.target.value);
          if (iI === 1) {
            IG("irctc_id", b9.target.value);
          }
        }} title={IA ? "This IRCTC account is already in use in another window" : "IRCTC ID for this window"}><option value="">- IRCTC -</option>{jF.filter(b9 => String(b9.id) === String(id) || zV !== String(b9.id) && !zq.has(String(b9.id))).map(b9 => <option value={b9.id} key={b9.id}>{j8 === "irctc" ? b9.username : In(b9.username)}</option>)}</select></div></div><div className="mini-overrides"><div className="mini-field"><select className="mini-select rec-mask" value={iD} onFocus={() => j9("bank")} onBlur={() => j9(b9 => b9 === "bank" ? null : b9)} onChange={b9 => {
          iw(b9.target.value);
          IG("bank_id", b9.target.value);
        }}><option value="">- Select -</option>{(() => {
            let b9 = jR.filter(zz);
            let bi = bd => j8 === "bank" ? bd : Ln(bd);
            let bj = new Map();
            for (let bd of b9.filter(Hn)) {
              let bU = Wn(bd);
              if (!bj.has(bU)) {
                bj.set(bU, []);
              }
              bj.get(bU).push(bd);
            }
            let bz = (bY, bM) => String(bY).localeCompare(String(bM), undefined, {
              sensitivity: "base"
            });
            let bI = bY => Bn[Un(bY)] || zn(bY);
            let bb = [];
            for (let [bY, bM] of [...bj].sort((bP, bh) => bz(bP[0], bh[0]))) {
              bM.sort((bP, bh) => bz(bI(bP), bI(bh)));
              bb.push(<optgroup label={bi("Freecharge · " + bY)} key={"fc-" + bY}>{bM.map(bP => <option value={bP.id} key={bP.id}>{j8 === "bank" ? bI(bP) : bI(bP) + " · " + Gn(bY)}</option>)}</optgroup>);
            }
            for (let bP of b9.filter(bh => !Hn(bh)).sort((bh, bH) => bz(zn(bh), zn(bH)))) {
              bb.push(<option value={bP.id} key={bP.id}>{bi(zn(bP))}</option>);
            }
            return bb;
          })()}</select></div><div className="mini-field"><select className="mini-select" value={zI} onChange={b9 => {
          zb(b9.target.value);
          IG("proxy_id", b9.target.value);
        }} title="IP / Proxy for this window"><option value="">Home IP</option>{jK.map(b9 => {
            let bi = !!b9.label && b9.label !== b9.host + ":" + b9.port;
            let bj = bi ? b9.label : b9.host;
            return <option value={b9.id} className={bi ? "" : "rec-mask"} key={b9.id}>{bj}</option>;
          })}</select></div><div className="mini-field"><select className="mini-select" value={iG} onChange={b9 => {
          ik(b9.target.value);
          IG("quota", b9.target.value);
        }}>{An.map(b9 => <option value={b9.v} key={b9.v}>{b9.label}</option>)}</select></div></div><div className="mini-actions"><div className="mini-methods" data-count={b5.length} style={{
        gridTemplateColumns: "repeat(" + Math.max(1, b5.length) + ", 1fr)"
      }}>{b5.map(b9 => b9.key === "__web" ? <div className="mini-web-dd" ref={j1} key="__web"><button className={"mini-method mini-web-toggle" + (ip ? " is-open" : "")} data-tone="webgroup" aria-haspopup="menu" aria-expanded={ip} title="Choose a browser method" onClick={() => {
            iW(!1);
            j4(!1);
            j0(bi => !bi);
          }}><span className="mini-method-inner"><span className="material-icons">public</span>Web<span className="material-icons mini-web-caret">expand_more</span></span></button></div> : b9.key === "__app" ? <div className="mini-web-dd" ref={iu} key="__app"><button className={"mini-method mini-web-toggle" + (im ? " is-open" : "")} data-tone="appgroup" aria-haspopup="menu" aria-expanded={im} title="Choose how the App books" onClick={() => {
            j0(!1);
            j4(!1);
            iW(bi => !bi);
          }}><span className="mini-method-inner"><span className="material-icons">smartphone</span>App<span className="material-icons mini-web-caret">expand_more</span></span></button></div> : b9.key === "__premium" ? <div className="mini-web-dd" ref={j5} key="__premium"><button className={"mini-method mini-web-toggle" + (j3 ? " is-open" : "")} data-tone="premiumgroup" data-pass={Is ? "active" : "locked"} aria-haspopup={Is ? "menu" : undefined} aria-expanded={Is ? j3 : undefined} title={Is ? "Premium unlocked" + (Il ? " · until " + i7(Il) : "") : IT > 0 ? "Re-check in " + IT + "s" : "Premium locked - tap to re-check · contact support for activation"} onClick={async () => {
            j0(!1);
            iW(!1);
            if (Is) {
              j4(bi => !bi);
              return;
            }
            j4(!1);
            if (!(IT > 0)) {
              if (await Iq()) {
                ID.show("Premium activated");
                j4(!0);
                return;
              }
              ID.show("Premium not active - contact support for activation");
            }
          }}><span className="mini-method-inner"><span className="material-icons">{Is ? "workspace_premium" : "lock"}</span>{Is ? "Premium" : IT > 0 ? "Re-check " + IT + "s" : "Premium"}{Is ? <span className="material-icons mini-web-caret">expand_more</span> : <span className="material-icons mini-premium-lock" aria-hidden="true">chevron_right</span>}</span></button></div> : b6(b9, !1))}{b0 && ip && <div className="mini-web-row" role="menu" ref={j2} style={{
          gridTemplateColumns: "repeat(" + Ip.length + ", 1fr)"
        }}>{Ip.map(b9 => b6(b9, "web"))}</div>}{b2 && im && <div className="mini-web-row" role="menu" ref={iS} style={{
          gridTemplateColumns: "repeat(" + b1.length + ", 1fr)"
        }}>{b1.map(b9 => b6(b9, "app"))}</div>}{b4 && j3 && <div className="mini-web-row" role="menu" ref={j6} style={{
          gridTemplateColumns: "repeat(" + b3.length + ", 1fr)"
        }}>{b3.map(b9 => b6(b9, "premium"))}</div>}{!1}</div>{jb && <button className="mini-paystop" onClick={Iy}><span className="material-icons">block</span><span className="mini-paystop-label">STOP</span></button>}</div><footer className="mini-footer"><span className={"mini-avl-badge is-" + IO} title={zw?.label || ""}><span className="mini-avl-dot" />{zk ? "Checking..." : zw?.label || "-"}</span>{z5 && <label className={"mini-mode mini-fast-toggle mini-footer-fast" + (z1 ? " is-on" : "")} title={z1 ? "Fast Mode ON - W1 / W3 use the fast engine" : "Fast Mode - book W1 / W3 with the fast engine"}><input type="radio" checked={z1} onClick={() => z2(b9 => !b9)} readOnly={!0} />FAST</label>}<span className="mini-clock">{zQ}</span></footer>{Ic && (Ic.preview ? <_Component5 booked={Ic} ticket={{
      from_code: "ANDI",
      to_code: "BWN",
      train_number: "13052",
      travel_class: "SL",
      quota: "TQ",
      journey_date: "2026-12-10",
      passengers: [{
        name: "A"
      }, {
        name: "B"
      }, {
        name: "C"
      }, {
        name: "D"
      }]
    }} paired={!0} slot={2} onClose={Ix} /> : <_Component5 booked={Ic} ticket={ij} paired={zJ} slot={iI} onClose={Ix} />)}{ih && !ic && (() => {
      let b9 = jF.find(bi => String(bi.id) === String(id))?.password || "";
      return <div className="mini-overlay"><div className="mini-overlay-card mini-manual-card rec-block"><div className="mini-overlay-title">Log in manually</div><div className="mini-manual-row"><span className="mini-manual-label">User</span><select className={"mini-manual-input mini-manual-select" + (IA ? " mini-select-error" : "")} value={id} onChange={bi => {
              iU(bi.target.value);
              if (iI === 1) {
                IG("irctc_id", bi.target.value);
              }
            }} title={IA ? "This IRCTC account is already in use in another window" : "IRCTC ID for this window"}><option value="">- Select IRCTC ID -</option>{jF.filter(bi => String(bi.id) === String(id) || zV !== String(bi.id) && !zq.has(String(bi.id))).map(bi => <option value={bi.id} key={bi.id}>{bi.username}</option>)}</select></div><div className="mini-manual-row"><span className="mini-manual-label">Pass</span><input className="mini-manual-input" readOnly={!0} type={is ? "text" : "password"} value={b9} onFocus={bi => bi.target.select()} /><button type="button" className="mini-manual-btn" title={is ? "Hide" : "Show"} onClick={() => iL(bi => !bi)}>{is ? "Hide" : "Show"}</button></div>{!il && <div className="mini-overlay-body">Enter these in the browser to log in - this closes once you’re logged in.</div>}{il && <button type="button" className="btn btn-primary mini-manual-done" disabled={!iE} onClick={() => {
            if (iE) {
              iQ(true);
            }
          }}>{iE ? "Done" : "Log in first…"}</button>}</div></div>;
    })()}{ih && ic && <div className="mini-overlay"><div className="mini-overlay-card mini-manual-card rec-block"><div className="mini-overlay-title">Keep Clicking Search</div><div className="mini-overlay-body"><strong>Har 1 minute mein 'Search Trains' button par click karte rahein - booking ke dauraan</strong> - isse session active rehta hai aur booking successful hone ke chances badh jaate hain.</div><button type="button" className="btn btn-primary mini-manual-done" onClick={async () => {
          try {
            if (!(await window.api.booking.manualLoginDone({
              sessionKey: ij?.id + "_" + iI
            }))?.ready) {
              ID.show("Log in first");
            }
          } catch {}
        }}>Done - start booking</button></div></div>}{jE && (() => {
      let b9 = jE.status || {};
      let bi = b9.exists && b9.valid;
      return <div className="mini-overlay"><div className="mini-overlay-card" style={{
          position: "relative"
        }}><button className="mini-qr-close" title="Close (change Mini settings before starting)" onClick={() => jo(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">{bi ? "Tokens available" : "No tokens"}</div><div className="mini-overlay-body">{bi ? "Use existing tokens or capture fresh ones?" : b9.exists ? "Your saved tokens have expired. Generate fresh ones via Settings -> Tokens before booking." : "No tokens generated yet. Go to Settings -> Tokens, click Generate, and walk through to the Payments page in Chrome first."}</div><div className="mini-overlay-actions">{bi ? <Y.Fragment><button className="btn" onClick={() => {
                jo(null);
                window.api.tokens.openWindow();
              }}>Capture new</button><button className="btn btn-primary" onClick={() => {
                jo(null);
                Ig("web");
              }}>Use existing</button></Y.Fragment> : <Y.Fragment><button className="btn" onClick={() => jo(null)}>Cancel</button><button className="btn btn-primary" onClick={() => {
                jo(null);
                window.api.tokens.openWindow();
              }}>Open Tokens</button></Y.Fragment>}</div></div></div>;
    })()}{jc && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jQ(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Profile ready</div><div className="mini-overlay-body">Profile already set up. Run the 30s warmup, or skip it to start now with the saved tokens? Skip only when you're short on time.</div><div className="mini-overlay-actions"><button className="btn" onClick={() => {
            jQ(null);
            Ig("web3");
          }}>With warmup</button><button className="btn btn-primary" onClick={() => {
            jQ(null);
            Ig("web3", {
              skipWarmup: !0
            });
          }}>Without warmup</button></div></div></div>}{jD && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jw(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Profile ready</div><div className="mini-overlay-body">Profile already set up. Run the 30s warmup, or skip it to start now with the saved tokens? Skip only when you're short on time.</div><div className="mini-overlay-actions"><button className="btn" onClick={() => {
            jw(null);
            Ig("web5");
          }}>With warmup</button><button className="btn btn-primary" onClick={() => {
            jw(null);
            Ig("web5", {
              skipWarmup: !0
            });
          }}>Without warmup</button></div></div></div>}{jG && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jk(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Profile ready</div><div className="mini-overlay-body">Profile already set up. Run the 30s warmup, or skip it to start now with the saved tokens? Skip only when you're short on time.</div><div className="mini-overlay-actions"><button className="btn" onClick={() => {
            jk(null);
            Ig("web7");
          }}>With warmup</button><button className="btn btn-primary" onClick={() => {
            jk(null);
            Ig("web7", {
              skipWarmup: !0
            });
          }}>Without warmup</button></div></div></div>}{jX && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jv(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Choose browser</div><div className="mini-overlay-body">Which browser should Web 6 open? The booking flow is the same either way.</div><div className="mini-browser-pick">{[{
            kind: "comet",
            label: "Comet",
            Logo: a
          }, {
            kind: "chrome",
            label: "Chrome",
            Logo: i6
          }].map(({
            kind: b9,
            label: bi,
            Logo: _Component6
          }) => {
            let bz = !!ja && ja[b9] === !1;
            return <button className="mini-browser-logo" data-missing={bz ? "1" : undefined} data-tip={bz ? "Download " + bi : bi} aria-label={bz ? "Download " + bi : bi} onClick={() => IC(b9, bi)} key={b9}><_Component6 size={26} />{bz && <span className="material-icons mini-browser-dl" aria-hidden="true">download</span>}</button>;
          })}</div></div></div>}{jY && (() => {
      let b9 = !!jY.done;
      let bi = b9 && jY.warmedAt ? kn(Math.max(0, Date.now() - jY.warmedAt)) : "";
      return <div className="mini-overlay"><div className="mini-overlay-card" style={{
          position: "relative"
        }}><button className="mini-qr-close" title="Cancel" onClick={() => jM(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">{b9 ? "Tokens available" : "No tokens"}</div><div className="mini-overlay-body">{b9 ? "Tokens are ready" + (bi ? " (generated " + bi + " ago)" : "") + ". Book now, or generate fresh tokens." : "No tokens generated yet. Generate tokens first, or book anyway - Web 2 may be blocked during tatkal without them."}</div><div className="mini-overlay-actions"><button className="btn" onClick={() => {
              jM(null);
              window.api.tokens.openWindow("web2");
            }}>Generate Token</button><button className="btn btn-primary" onClick={() => {
              jM(null);
              Ig("web2");
            }}>Book</button></div></div></div>;
    })()}{jC && <div className="mini-overlay"><div className="mini-overlay-card" style={{
        position: "relative"
      }}><button className="mini-qr-close" title="Cancel" onClick={() => jJ(null)}><span className="material-icons">close</span></button><div className="mini-overlay-title">Session expired</div><div className="mini-overlay-body">IRCTC flagged the tokens used for this run.{" " + jC.remaining + " backup token" + (jC.remaining === 1 ? "" : "s") + " left."} Retry with the next captured token? The browser reopens - log in again to continue.</div><div className="mini-overlay-actions"><button className="btn" onClick={() => jJ(null)}>Cancel</button><button className="btn btn-primary" onClick={() => {
            let b9 = jC.nextTokenId;
            jJ(null);
            Ig("web", {
              web1TokenId: b9
            });
          }}>Retry with backup</button></div></div></div>}{I0 && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Amount exceeds limit</div><div className="mini-overlay-body">Total ₹{I0.amount} is above your max ₹{I0.maxFare}. Continue?</div><div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: !1
            });
            I1(null);
          }}>No</button><button className="btn btn-primary" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: !0
            });
            I1(null);
          }}>Yes</button></div></div></div>}{I6 && (() => {
      let b9 = ij.id + "_" + iI;
      let bi = bY => {
        window.api.booking.chooseGateway({
          sessionKey: b9,
          choice: bY
        });
        I7(null);
      };
      let bj = I6.upiOptions;
      let bz = I8.trim();
      let bI = /^[\w.\-]{2,}@[a-zA-Z][\w.\-]{1,}$/.test(bz);
      let bb = !bj.length || !Ii;
      let bd = bb ? bz : Ii;
      let bU = bb ? bI : !0;
      return <div className="mini-overlay"><div className="mini-overlay-card mini-gw-card"><div className="mini-overlay-title">{I6.failedLabel || "Payment"} did not open</div><div className="mini-overlay-body">Nothing was charged. Pay{I6.amount == null ? null : <Y.Fragment> <b>₹{Number(I6.amount).toFixed(2)}</b></Y.Fragment>} by UPI request, or retry the QR:</div>{bj.length > 0 && <select className="mini-select mini-gw-select rec-mask" value={Ii} onChange={bY => Ij(bY.target.value)} title="Send the UPI request to this id">{bj.map(bY => <option value={bY.vpa} key={bY.vpa}>{bY.vpa}</option>)}<option value="">Other UPI ID...</option></select>}{bb && <input className="bingo-input mini-gw-input" placeholder="UPI ID (name@bank)" value={I8} onChange={bY => I9(bY.target.value)} onKeyDown={bY => {
            if (bY.key === "Enter" && bU) {
              bi({
                kind: "razorpay",
                vpa: bd
              });
            }
          }} autoFocus={!0} />}<div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => bi(null)}>Cancel</button><span className="mini-gw-right"><button className="btn" onClick={() => bi({
                kind: "ipay"
              })}>Retry QR</button><button className="btn btn-primary" disabled={!bU} onClick={() => bi({
                kind: "razorpay",
                vpa: bd
              })}>Pay by UPI</button></span></div></div></div>;
    })()}{I4 && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Payment failed on {I4.failedLabel}</div><div className="mini-overlay-body">{I4.reason ? <Y.Fragment>{I4.reason}.<br /></Y.Fragment> : null}Try a different gateway to continue this booking?<br /><b>Only continue if the money was NOT debited</b> from your account - if it was, stop and check your bank / Booking History instead.</div><div className="mini-overlay-actions" style={{
          flexWrap: "wrap",
          justifyContent: "center"
        }}><button className="btn btn-danger" onClick={() => {
            window.api.booking.chooseGateway({
              sessionKey: ij.id + "_" + iI,
              choice: null
            });
            I5(null);
          }}>Stop</button>{I4.options.map(b9 => <button className="btn btn-primary" onClick={() => {
            window.api.booking.chooseGateway({
              sessionKey: ij.id + "_" + iI,
              choice: {
                code: b9.code
              }
            });
            I5(null);
          }} key={b9.code}>Try {b9.label}</button>)}</div></div></div>}{I2 && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Waitlist - not confirmed</div><div className="mini-overlay-body">Status is <b>{I2.status}</b>. Confirmed berths aren’t available. Proceed to payment anyway (book waitlist)?</div><div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: !1
            });
            I3(null);
          }}>Cancel</button><button className="btn btn-primary" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: !0
            });
            I3(null);
          }}>Proceed to payment</button></div></div></div>}{Iz && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Booking not open from your station</div><div className="mini-overlay-body">Booking isn’t allowed from <b>{Iz.realFrom}→{Iz.realTo}</b> right now. We found a bookable route on the same train:<br /><b>{Iz.from}→{Iz.to}</b>{Iz.status ? <Y.Fragment> (<b>{Iz.status}</b>)</Y.Fragment> : null}.<br />You’ll still board at <b>{Iz.realFrom}</b>. Fare may be higher. Continue?</div><div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: !1
            });
            II(null);
          }}>Cancel</button><button className="btn btn-primary" onClick={() => {
            window.api.booking.confirmFare({
              sessionKey: ij.id + "_" + iI,
              accept: !0
            });
            II(null);
          }}>Continue</button></div></div></div>}{Ib && <div className="mini-overlay"><div className="mini-overlay-card"><div className="mini-overlay-title">Journey date not allowed</div><div className="mini-date-switch-err">{Ib.msg}</div><div className="mini-overlay-body"><label className="mini-date-switch-label" htmlFor="mini-date-switch-input">Journey date</label><input id="mini-date-switch-input" className="mini-date-switch-input" type="date" value={IU} onChange={b9 => IY(b9.target.value)} /><div className="mini-date-switch-timer">Pick a new date - the booking stops in <b>{IM}s</b> if not changed</div></div><div className="mini-overlay-actions"><button className="btn btn-danger" onClick={() => {
            window.api.booking.confirmDate({
              sessionKey: ij.id + "_" + iI,
              date: null
            });
            Id(null);
          }}>Stop</button><button className="btn btn-primary" disabled={!IU || IU === Ib.date} onClick={() => {
            window.api.booking.confirmDate({
              sessionKey: ij.id + "_" + iI,
              date: IU
            });
            Id(null);
          }}>Continue</button></div></div></div>}{IE && !Ih && <div className="mini-overlay"><div className="mini-overlay-card mini-pair-confirm-card"><div className="mini-pair-confirm-icon"><span className="material-icons">{IE.collect ? "account_balance_wallet" : "qr_code_2"}</span></div><div className="mini-overlay-title">{IE.paid ? "Payment already done" : IE.collect ? "Payment already running" : "QR already shown"}</div><div className="mini-pair-confirm-msg">{IE.paid ? "Payment for this booking has already been completed in" : IE.collect ? "Payment for this booking is already being made in" : "The QR code for this booking is being displayed in"} <b>Pair {IE.winnerSlot}</b>.<br />Do you want to make payment from this window too?{IE.paid && <Y.Fragment><br /><span className="mini-pair-confirm-warn">Paying again will charge you twice.</span></Y.Fragment>}</div><div className="mini-pair-confirm-actions"><button type="button" className="mini-pair-confirm-btn secondary" onClick={Iy} title="Stop payment in this window">Not now</button><button type="button" className="mini-pair-confirm-btn" onClick={() => {
            window.api.booking.confirmPairQr({
              ticketId: ij?.id,
              slot: iI
            });
            Io(null);
          }}>{IE.collect ? "Pay here too" : "Show QR here"}</button></div></div></div>}{Ih && (() => {
      let b9 = Ih.phase === "confirming";
      let bi = !b9 && Ih.shownAt && Date.now() - Ih.shownAt >= 18000;
      let bj = Ih.qrExpiresMs ? Math.max(0, Ih.qrExpiresMs - Date.now()) : null;
      let bz = bj == null ? null : String(Math.floor(bj / 60000)).padStart(2, "0");
      let bI = bj == null ? null : String(Math.floor(bj % 60000 / 1000)).padStart(2, "0");
      let bb = !b9 && !bi && bj != null && bj < 60000;
      return <div className="mini-overlay"><div className="mini-overlay-card mini-qr-card"><button className="mini-qr-close" title="Cancel payment" onClick={() => {
            IH(null);
            Iy();
          }}><span className="material-icons">close</span></button><div className="mini-qr-ticket-name mini-qr-name-top rec-mask">{ij?.name || ""}</div>{b9 ? <div className="mini-qr-flash mini-qr-flash-confirm">PAYMENT RECEIVED</div> : bi ? <div className="mini-qr-flash mini-qr-flash-calm">PAY ₹{Number(Ih.amount).toFixed(2)}{bj != null && <span style={{
              marginLeft: "0.4rem",
              fontWeight: 700,
              letterSpacing: "0.03333333rem"
            }}>· {bz}:{bI} left</span>}</div> : <div className="mini-qr-flash" style={bb ? {
            background: "#e53935",
            color: "#fff"
          } : undefined}>PAY ₹{Number(Ih.amount).toFixed(2)} FAST!{bj != null && <span style={{
              marginLeft: "0.4rem",
              fontWeight: 700,
              letterSpacing: "0.03333333rem"
            }}>· {bz}:{bI} left</span>}</div>}{Ih.qrCode ? <img className={"mini-qr-img" + (b9 ? " mini-qr-img-dim" : "")} src={"data:image/png;base64," + Ih.qrCode} alt={Ih.paymentMethod || "QR"} /> : <div className="mini-qr-placeholder" style={{
            padding: "1.33333333rem 1.06666667rem",
            textAlign: "center",
            fontSize: "0.86666667rem",
            lineHeight: 1.4
          }}>Scan the QR shown in the<br /><b>{Ih.paymentMethod || "gateway"}</b> window</div>}<div className={"mini-qr-status" + (b9 ? " mini-qr-status-confirm" : "")}><span className="mini-qr-status-dot" />{b9 ? "Confirming your ticket with IRCTC... please don’t pay again" : bi ? "Already paid? Confirming can take a minute - please don’t pay again. Not yet? Scan to pay." : "Waiting for your payment..."}</div><div className="mini-qr-head"><span className="mini-qr-head-text"><span className="mini-qr-head-meta">{iT ? IK(iT) : ""}</span></span><span className="mini-qr-route">{Ih.fromCode} → {Ih.toCode}</span></div></div></div>;
    })()}{(zN || zy || zf) && (() => {
      let b9 = () => {
        zR(null);
        zx(!1);
        zm(!1);
        zK("");
      };
      let bi = () => {
        let bU = zg.trim();
        if (bU) {
          window.api.booking.submitCaptcha({
            sessionKey: ij.id + "_" + iI,
            answer: bU
          });
          b9();
        }
      };
      let bj = () => {
        window.api.booking.submitCaptcha({
          sessionKey: ij.id + "_" + iI,
          answer: null
        });
        b9();
      };
      let bz = zW || (zf ? "Mobile Number" : zy ? "Aadhaar OTP" : "Enter captcha");
      let bI = zS || (zf ? "ENTER YOUR MOBILE NUMBER" : zy ? "ENTER OTP SENT TO AADHAAR MOBILE" : "FILL CAPTCHA FAST!");
      let bb = zy || zf;
      let bd = zy ? 6 : zf ? 10 : undefined;
      return <div className="mini-overlay"><div className="mini-overlay-card" style={{
          position: "relative"
        }}><button className="mini-qr-close" title="Cancel" onClick={bj}><span className="material-icons">close</span></button><div className="mini-overlay-title">{bz}</div><div className="mini-qr-flash">{bI}</div>{!zy && !zf && <img className="mini-captcha-img" src={"data:image/png;base64," + zN} alt="captcha" />}<input className="bingo-input mini-captcha-input" autoFocus={!0} inputMode={bb ? "numeric" : "text"} maxLength={bd} placeholder={zy ? "6-digit OTP" : zf ? "10-digit mobile number" : ""} value={zg} onChange={bU => zK(bb ? bU.target.value.replace(/\D/g, "").slice(0, bd) : bU.target.value)} onKeyDown={bU => {
            if (bU.key === "Enter") {
              bi();
            }
          }} /><div className="mini-overlay-actions">{zy && !zW && (() => {
              let bU = Math.max(0, Math.ceil((zZ - Date.now()) / 1000));
              return <button className="btn" disabled={bU > 0} onClick={() => {
                window.api.booking.resendOtp({
                  sessionKey: ij.id + "_" + iI
                });
                zK("");
              }}>{bU > 0 ? "Resend in " + bU + "s" : "Resend OTP"}</button>;
            })()}<button className="btn btn-primary" disabled={!zg.trim()} onClick={bi}>Submit</button></div></div></div>;
    })()}{ID.element}</div>;
}
(0, g.createRoot)(document.getElementById("root")).render(<Jn />);