(function() {
    "use strict";

    function formatPhoneNumber(phoneNumber) {
        const digits = normalizePhone(phoneNumber);
        if (digits.length === 10) {
            return (
                "(" +
                digits.slice(0, 3) +
                ") " +
                digits.slice(3, 6) +
                "-" +
                digits.slice(6)
            );
        }
        return phoneNumber;
    }

    function normalizePhone(phone) {
        if (!phone) return "";
        const digits = phone.replace(/\D/g, "");
        if (digits.length === 11 && digits.startsWith("1")) {
            return digits.slice(1);
        }
        return digits.length === 10 ? digits : "";
    }

    function getNumberMap() {
        try {
            const dataElement = document.getElementById("update-numbers-data");
            return dataElement ? JSON.parse(dataElement.textContent) : {};
        } catch (e) {
            // graceful fallback for json parsing errors
            return {};
        }
    }

    function replaceTextInElement(element, normalized, formatted) {
        // if element has no children, replace all text content
        if (element.children.length === 0) {
            const text = element.textContent ? .trim() || "";
            if (normalizePhone(text) === normalized) {
                element.textContent = formatted;
            }
            return;
        }

        // element has children - walk through text nodes only
        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            null,
            false,
        );

        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) {
            textNodes.push(node);
        }

        textNodes.forEach((textNode) => {
            const text = textNode.textContent ? .trim() || "";
            if (normalizePhone(text) === normalized) {
                textNode.textContent = formatted;
            }
        });
    }

    function replacePhoneNumbers() {
        const numberMap = getNumberMap();

        if (!numberMap || Object.keys(numberMap).length === 0) {
            return;
        }

        // helper function to replace phone number for any element
        function replacePhoneForElement(_, tracking, callback) {
            if (tracking) {
                const formattedTracking = formatPhoneNumber(tracking);
                callback(tracking, formattedTracking);
            }
        }

        // replace tel: links
        const telLinks = document.querySelectorAll("a[href^='tel:']");

        telLinks.forEach((link) => {
            const original = link.href.replace("tel:", "");
            const normalized = normalizePhone(original);
            const tracking = numberMap[normalized];

            replacePhoneForElement(original, tracking, (rawTracking, formatted) => {
                link.href = "tel:" + rawTracking;
                replaceTextInElement(link, normalized, formatted);
            });
        });

        // replace elements with phone-number-text class
        const phoneTextElements = document.querySelectorAll(".phone-number-text");

        phoneTextElements.forEach((element) => {
            const originalText = element.textContent ? .trim() || "";
            const normalized = normalizePhone(originalText);
            const tracking = numberMap[normalized];

            if (normalized && tracking) {
                replacePhoneForElement(originalText, tracking, (_, formatted) => {
                    replaceTextInElement(element, normalized, formatted);
                });
            }
        });
    }

    function init() {
        // replace phone numbers after everything has loaded
        replacePhoneNumbers();

        // Set up observer for dynamic content
        const observer = new MutationObserver((mutations) => {
            let hasNewPhoneContent = false;
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        if (
                            (node.tagName === "A" && node.href ? .startsWith("tel:")) ||
                            node.classList ? .contains("phone-number-text") ||
                            node.querySelectorAll ? .("a[href^='tel:'], .phone-number-text")
                            .length > 0
                        ) {
                            hasNewPhoneContent = true;
                        }
                    }
                });
            });
            if (hasNewPhoneContent) {
                replacePhoneNumbers();
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });

        // Store observer reference for cleanup
        window._callTrackingObserver = observer;
    }

    // Initialize call tracking
    init();
})();

/* Mobile bottom bar: make Call / Book / Text / Email buttons work */
(function () {
  var links = {
    call: "tel:+13609106249",
    book: "/contact-us/",
    text: "sms:+13609106249",
    email: "mailto:procoatconstruction@icloud.com"
  };
  function wireBottomBar() {
    var buttons = document.querySelectorAll(".widget-container .widget-button");
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        if (btn.getAttribute("data-wired")) return;
        var href = links[(btn.textContent || "").trim().toLowerCase()];
        if (!href) return;
        btn.setAttribute("data-wired", "1");
        btn.setAttribute("role", "link");
        btn.setAttribute("tabindex", "0");
        var go = function () { window.location.href = href; };
        btn.addEventListener("click", go);
        btn.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); }
        });
      })(buttons[i]);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireBottomBar);
  } else {
    wireBottomBar();
  }
})();
