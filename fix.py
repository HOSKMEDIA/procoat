import argparse
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlparse


ROOT = Path(".")
BASE_COMMIT = "87d33e4"
HTML_FILES = sorted(ROOT.rglob("index.html"))
VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1">'
FAVICON = '<link rel="icon" type="image/png" href="/images/image_69a87f4e5c7cd75eb83ea1c9.png">'
BLOG_LINK_RE = re.compile(
    r'(href=["\'])https://procoatconstructionllc\.com(/blog/[a-z0-9\-]+)(["\'])',
    re.IGNORECASE,
)
NEXT_IMAGE_RE = re.compile(
    r'/_next/image\?url=([^"\'& >]+)(?:(?:&amp;|&)w=[^"\' >]+)?(?:(?:&amp;|&)q=[^"\' >]+)?',
    re.IGNORECASE,
)
IMAGEKIT_URL_RE = re.compile(
    r'https://ik\.imagekit\.io/4wu305uo4(?:/tr:[^/]+)?/([^"\'?# >)]+)',
    re.IGNORECASE,
)
TRACKING_SCRIPT_RE = re.compile(
    r'<script\b[^>]+src=["\'][^"\']*(?:cloud\.umami\.is|/_vercel/insights/)[^"\']*["\'][^>]*>\s*</script>',
    re.IGNORECASE,
)
TRACKING_PRELOAD_RE = re.compile(
    r'<link\b[^>]+href=["\'][^"\']*cloud\.umami\.is/[^"\']*["\'][^>]*>',
    re.IGNORECASE,
)
IK_PRECONNECT_RE = re.compile(
    r'<link\b[^>]+href=["\']https://ik\.imagekit\.io["\'][^>]*>',
    re.IGNORECASE,
)
NEXT_IMAGE_PRELOAD_RE = re.compile(
    r'<link\b[^>]+rel=["\']preload["\'][^>]+/_next/image\?url=[^>]*>',
    re.IGNORECASE,
)

INTERACTIVITY_SCRIPT = """<script>
document.addEventListener('DOMContentLoaded', function() {
  var dryingServices = [
    { href: '/services/structural-drying-dehumidification', label: 'Structural Drying & Dehumidification', image: '/images/image_69c21c365c7cd75eb8f59701.jpg' },
    { href: '/services/burst-pipe-water-damage-repair', label: 'Burst Pipe Water Damage Repair', image: '/images/image_69c21ccf5c7cd75eb8fe6010.jpg' },
    { href: '/services/ceiling-water-damage-repair', label: 'Ceiling Water Damage Repair', image: '/images/image_69b335f85c7cd75eb89b987f.jpeg' },
    { href: '/services/wall-drywall-water-damage-repair', label: 'Wall & Drywall Water Damage Repair', image: '/images/image_69b335f95c7cd75eb89b998e.jpeg' },
    { href: '/services/wet-carpet-flooring-removal', label: 'Wet Carpet & Flooring Removal', image: '/images/image_69c21d415c7cd75eb805360c.jpg' },
    { href: '/services/hardwood-floor-water-damage-drying', label: 'Hardwood Floor Water Damage Drying', image: '/images/image_69b336855c7cd75eb89eec26.jpeg' },
    { href: '/services/roof-leak-water-damage-restoration', label: 'Roof Leak Water Damage Restoration', image: '/images/image_69b336855c7cd75eb89ee9ef.jpeg' },
    { href: '/services/crawl-space-water-damage-restoration', label: 'Crawl Space Water Damage Restoration', image: '/images/image_69c21b965c7cd75eb8f01cd8.jpg' },
    { href: '/services/drywall-repair-after-water-damage', label: 'Drywall Repair After Water Damage', image: '/images/image_69ae36b35c7cd75eb810c7ad.webp' },
    { href: '/services/flooring-install-after-water-damage', label: 'Flooring Install After Water Damage', image: '/images/image_69b336cd5c7cd75eb8a0a2cb.jpeg' },
    { href: '/services/kitchen-bathroom-remodeling-services', label: 'Kitchen & Bathroom Remodeling Services', image: '/images/image_69b336855c7cd75eb89ee784.jpeg' },
    { href: '/services/kitchen-bathroom-rebuild-after-water-damage', label: 'Kitchen & Bathroom Rebuild After Water Damage', image: '/images/image_69b336905c7cd75eb89f2714.jpeg' }
  ];

  var cleanupServices = [
    { href: '/services/247-emergency-water-damage-restoration', label: '24/7 Emergency Water Damage Restoration', image: '/images/image_69c21b505c7cd75eb8ed8916.jpg' },
    { href: '/services/emergency-water-extraction-pump-out', label: 'Emergency Water Extraction & Pump Out', image: '/images/image_69c21adf5c7cd75eb8e95e7f.jpg' },
    { href: '/services/flood-damage-cleanup-services', label: 'Flood Damage Cleanup Services', image: '/images/image_69c21b185c7cd75eb8eb59e9.jpg' },
    { href: '/services/appliance-leak-water-damage-cleanup', label: 'Appliance Leak Water Damage Cleanup', image: '/images/image_69ae36b25c7cd75eb810c17f.webp' },
    { href: '/services/sewage-backup-cleanup-sanitization', label: 'Sewage Backup Cleanup & Sanitization', image: '/images/image_69b336855c7cd75eb89eeb5b.jpeg' },
    { href: '/services/storm-rain-water-intrusion-cleanup', label: 'Storm & Rain Water Intrusion Cleanup', image: '/images/image_69b336855c7cd75eb89eeaeb.jpeg' },
    { href: '/services/basement-flood-cleanup', label: 'Basement Flood Cleanup', image: '/images/image_69b336855c7cd75eb89ee9d7.jpeg' },
    { href: '/services/water-damage-reconstruction-services', label: 'Water Damage Reconstruction Services', image: '/images/image_69ae36b25c7cd75eb810c000.webp' }
  ];

  var navLinks = [
    { href: '/reviews', label: 'Reviews' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact-us', label: 'Contact' },
    { href: '/about-us', label: 'About Us' },
    { href: '/projects', label: 'Projects' },
    { href: '/blog', label: 'Blog' }
  ];

  if (!document.getElementById('procoat-static-style')) {
    var style = document.createElement('style');
    style.id = 'procoat-static-style';
    style.textContent = ''
      + 'html,body{max-width:100%;overflow-x:hidden;}'
      + 'img,svg,video,canvas,iframe{max-width:100%;height:auto;}'
      + '#procoat-mobile-menu{position:fixed;inset:0;z-index:9999;display:none;}'
      + '#procoat-mobile-menu .pc-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.16);}'
      + '#procoat-mobile-menu .pc-panel{position:absolute;top:0;right:0;height:100%;width:min(370px,calc(100vw - 6px));background:#fff;box-shadow:-14px 0 40px rgba(0,0,0,.16);overflow-y:auto;transform:translateX(100%);transition:transform .28s ease;}'
      + '#procoat-mobile-menu.is-open .pc-panel{transform:translateX(0);}'
      + '#procoat-mobile-menu .pc-inner{padding:20px 8px 28px;}'
      + '#procoat-mobile-menu .pc-close-row{display:flex;justify-content:flex-end;margin-bottom:12px;}'
      + '#procoat-mobile-menu .pc-close{border:0;background:none;color:#111827;font-size:38px;line-height:1;cursor:pointer;padding:0 10px 0 0;}'
      + '#procoat-mobile-menu .pc-accordion{border:0;background:none;width:100%;display:flex;align-items:center;justify-content:space-between;padding:16px 12px;color:#111827;font-size:17px;font-weight:700;text-align:left;cursor:pointer;}'
      + '#procoat-mobile-menu .pc-chevron{font-size:22px;line-height:1;color:#111827;transition:transform .2s ease;}'
      + '#procoat-mobile-menu .pc-accordion[aria-expanded="true"] .pc-chevron{transform:rotate(180deg);}'
      + '#procoat-mobile-menu .pc-submenu{display:none;padding:0 0 6px;}'
      + '#procoat-mobile-menu .pc-submenu.is-open{display:block;}'
      + '#procoat-mobile-menu .pc-submenu a{display:block;padding:14px 24px;color:#111827;text-decoration:none;font-size:15px;line-height:1.55;font-weight:500;}'
      + '#procoat-mobile-menu .pc-submenu a:hover,#procoat-mobile-menu .pc-link:hover{background:#f3efef;}'
      + '#procoat-mobile-menu .pc-link{display:block;padding:14px 12px;color:#111827;text-decoration:none;font-size:17px;line-height:1.45;font-weight:500;}'
      + '#procoat-mobile-menu .pc-actions{display:flex;gap:18px;flex-wrap:wrap;padding:18px 12px 4px;}'
      + '#procoat-mobile-menu .pc-action-primary,#procoat-mobile-menu .pc-action-secondary{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;text-decoration:none;font-weight:700;font-size:16px;border:1px solid #d58d6e;}'
      + '#procoat-mobile-menu .pc-action-primary{background:#d58d6e;color:#fff;}'
      + '#procoat-mobile-menu .pc-action-secondary{background:#fff;color:#d58d6e;}'
      + '#procoat-mobile-menu .pc-action-secondary svg{width:17px;height:17px;margin-right:8px;stroke:currentColor;fill:none;}'
      + '.pc-dropdown{display:none;position:absolute;top:100%;left:50%;transform:translateX(-50%);background:#fff;border:1px solid rgba(0,0,0,.08);border-radius:12px;padding:8px 0;min-width:290px;max-width:min(90vw,360px);z-index:100;box-shadow:0 18px 40px rgba(0,0,0,.14);}'
      + '.pc-dropdown a{display:block;color:#111827;padding:10px 18px;text-decoration:none;font-size:13px;font-weight:600;line-height:1.4;}'
      + '.pc-dropdown a:hover{background:#f7f1ee;color:#d58d6e;}'
      + '.grab-faqs-v1-content-inner{padding:0 20px 20px;}'
      + '.grab-faqs-v1-answer{color:#4b5563;font-size:16px;line-height:1.8;margin:0;}'
      + '@media (max-width: 640px){'
      + '[data-pc-topbanner="true"]{justify-content:space-between!important;gap:12px!important;padding:12px 14px!important;}'
      + '[data-pc-topbanner="true"]>span:nth-of-type(2){display:none!important;}'
      + '[data-pc-topbanner="true"]>span:nth-of-type(3){display:none!important;}'
      + '[data-pc-topbanner="true"]>span:last-of-type{gap:12px!important;flex-shrink:0;}'
      + '[data-pc-topbanner="true"]>span:last-of-type>span:first-child{display:none!important;}'
      + '[data-pc-topbanner="true"]>a[href^="tel:"]{font-size:14px!important;gap:8px!important;letter-spacing:0!important;min-width:0;flex-shrink:1;}'
      + '[data-pc-topbanner="true"]>a[href^="tel:"] span{white-space:nowrap;}'
      + '[data-pc-topbanner="true"] svg{width:16px!important;height:16px!important;}'
      + '.grab-services-title{font-size:2.15rem!important;line-height:1.05!important;}'
      + '.grab-services-carousel .grab-service-card{min-height:280px!important;}'
      + '.grab-footer-container{padding-left:20px!important;padding-right:20px!important;}'
      + '.grab-faqs-v1-title{font-size:2rem!important;line-height:1.15!important;}'
      + '}';
    document.head.appendChild(style);
  }

  function closeMobileMenu() {
    var overlay = document.getElementById('procoat-mobile-menu');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(function() {
      if (!overlay.classList.contains('is-open')) overlay.style.display = 'none';
    }, 280);
  }

  function openMobileMenu() {
    var overlay = document.getElementById('procoat-mobile-menu');
    if (!overlay) return;
    overlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(function() {
      overlay.classList.add('is-open');
    });
  }

  function buildMobileMenu() {
    var overlay = document.getElementById('procoat-mobile-menu');
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.id = 'procoat-mobile-menu';

    var backdrop = document.createElement('div');
    backdrop.className = 'pc-backdrop';
    backdrop.addEventListener('click', closeMobileMenu);
    overlay.appendChild(backdrop);

    var panel = document.createElement('div');
    panel.className = 'pc-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');

    var inner = document.createElement('div');
    inner.className = 'pc-inner';

    var closeRow = document.createElement('div');
    closeRow.className = 'pc-close-row';
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'pc-close';
    closeBtn.setAttribute('aria-label', 'Close menu');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', closeMobileMenu);
    closeRow.appendChild(closeBtn);
    inner.appendChild(closeRow);

    function makeAccordion(title, items) {
      var wrap = document.createElement('div');
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'pc-accordion';
      button.setAttribute('aria-expanded', 'false');
      button.innerHTML = '<span>' + title + '</span><span class="pc-chevron">⌄</span>';

      var menu = document.createElement('div');
      menu.className = 'pc-submenu';

      items.forEach(function(item) {
        var link = document.createElement('a');
        link.href = item.href;
        link.textContent = item.label;
        link.addEventListener('click', closeMobileMenu);
        menu.appendChild(link);
      });

      button.addEventListener('click', function() {
        var expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        menu.classList.toggle('is-open', !expanded);
      });

      wrap.appendChild(button);
      wrap.appendChild(menu);
      return wrap;
    }

    inner.appendChild(makeAccordion('Drying & Repairs', dryingServices));
    inner.appendChild(makeAccordion('Cleanup & Emergency', cleanupServices));

    navLinks.forEach(function(item) {
      var link = document.createElement('a');
      link.className = 'pc-link';
      link.href = item.href;
      link.textContent = item.label;
      link.addEventListener('click', closeMobileMenu);
      inner.appendChild(link);
    });

    var actions = document.createElement('div');
    actions.className = 'pc-actions';

    var getInTouch = document.createElement('a');
    getInTouch.href = '/contact-us';
    getInTouch.className = 'pc-action-primary';
    getInTouch.textContent = 'Get in touch';
    getInTouch.addEventListener('click', closeMobileMenu);
    actions.appendChild(getInTouch);

    var callUs = document.createElement('a');
    callUs.href = 'tel:+13609106249';
    callUs.className = 'pc-action-secondary';
    callUs.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path><path d="M14.05 2a9 9 0 0 1 8 7.94"></path><path d="M14.05 6A5 5 0 0 1 18 10"></path></svg>Call us (360) 910-6249';
    actions.appendChild(callUs);

    inner.appendChild(actions);
    panel.appendChild(inner);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);
    return overlay;
  }

  buildMobileMenu();

  document.querySelectorAll('.grab-navbar-variant-4-mobile-menu-button').forEach(function(btn) {
    if (btn.dataset.pcMenuBound === '1') return;
    btn.dataset.pcMenuBound = '1';
    btn.addEventListener('click', function() {
      openMobileMenu();
    });
  });

  function createDropdown(button, items) {
    var wrap = button.closest('[data-headlessui-state]') || button.parentElement;
    if (!wrap) return null;
    var existing = wrap.querySelector('.pc-dropdown');
    if (existing) return existing;

    var dropdown = document.createElement('div');
    dropdown.className = 'pc-dropdown';

    items.forEach(function(item) {
      var link = document.createElement('a');
      link.href = item.href;
      link.textContent = item.label;
      dropdown.appendChild(link);
    });

    wrap.style.position = 'relative';
    wrap.appendChild(dropdown);
    return dropdown;
  }

  [
    { label: 'Drying & Repairs', items: dryingServices },
    { label: 'Cleanup & Emergency', items: cleanupServices }
  ].forEach(function(group) {
    document.querySelectorAll('button, a').forEach(function(btn) {
      if ((btn.textContent || '').trim() !== group.label) return;
      if (btn.closest('#procoat-mobile-menu')) return;
      if (btn.dataset.pcDropdownBound === '1') return;
      btn.dataset.pcDropdownBound = '1';
      var dropdown = createDropdown(btn, group.items);
      if (!dropdown) return;
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var open = dropdown.style.display === 'block';
        document.querySelectorAll('.pc-dropdown').forEach(function(menu) { menu.style.display = 'none'; });
        dropdown.style.display = open ? 'none' : 'block';
      });
    });
  });

  document.addEventListener('click', function() {
    document.querySelectorAll('.pc-dropdown').forEach(function(menu) { menu.style.display = 'none'; });
  });

  document.querySelectorAll('button').forEach(function(btn) {
    if ((btn.textContent || '').trim().toLowerCase() === 'get in touch') {
      btn.addEventListener('click', function() { window.location.href = '/contact-us'; });
    }
  });

  function initFaqAccordions() {
    var faqEntries = [];
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function(script) {
      try {
        var parsed = JSON.parse(script.textContent);
        var payloads = Array.isArray(parsed) ? parsed : [parsed];
        payloads.forEach(function(payload) {
          if (payload && payload['@type'] === 'FAQPage' && Array.isArray(payload.mainEntity)) {
            faqEntries = payload.mainEntity;
          }
        });
      } catch (err) {
      }
    });

    document.querySelectorAll('.grab-faqs-v1').forEach(function(section) {
      var items = Array.prototype.slice.call(section.querySelectorAll('.grab-faqs-v1-item'));
      if (!items.length) return;

      function setOpen(item, open) {
        var trigger = item.querySelector('.grab-faqs-v1-trigger');
        var content = item.querySelector('[data-slot="accordion-content"]');
        var header = item.querySelector('h3');
        var icon = item.querySelector('.grab-faqs-v1-icon-wrapper svg');
        item.setAttribute('data-state', open ? 'open' : 'closed');
        if (header) header.setAttribute('data-state', open ? 'open' : 'closed');
        if (trigger) {
          trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
          trigger.setAttribute('data-state', open ? 'open' : 'closed');
        }
        if (content) {
          content.hidden = !open;
          content.setAttribute('data-state', open ? 'open' : 'closed');
        }
        if (icon) {
          icon.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
        }
      }

      items.forEach(function(item, index) {
        var trigger = item.querySelector('.grab-faqs-v1-trigger');
        var content = item.querySelector('[data-slot="accordion-content"]');
        if (!trigger || !content) return;

        if (!content.querySelector('.grab-faqs-v1-content-inner')) {
          var answerText = faqEntries[index] && faqEntries[index].acceptedAnswer ? faqEntries[index].acceptedAnswer.text : '';
          if (answerText) {
            var inner = document.createElement('div');
            inner.className = 'grab-faqs-v1-content-inner';
            var answer = document.createElement('p');
            answer.className = 'grab-faqs-v1-answer';
            answer.textContent = answerText;
            inner.appendChild(answer);
            content.appendChild(inner);
          }
        }

        if (trigger.dataset.pcFaqBound === '1') return;
        trigger.dataset.pcFaqBound = '1';
        setOpen(item, false);
        trigger.addEventListener('click', function() {
          var willOpen = trigger.getAttribute('aria-expanded') !== 'true';
          items.forEach(function(other) { setOpen(other, false); });
          setOpen(item, willOpen);
        });
      });
    });
  }

  function initServiceTabs() {
    var section = document.querySelector('.grab-services-section');
    if (!section) return;

    var tabs = Array.prototype.slice.call(section.querySelectorAll('[role="tab"]'));
    var carouselRoot = section.querySelector('.grab-services-carousel');
    var track = carouselRoot ? carouselRoot.querySelector('.overflow-hidden .flex') : null;
    var nav = section.querySelector('nav[aria-label="Services navigation"] ul');
    var prevBtn = section.querySelector('.grab-carousel-prev');
    var nextBtn = section.querySelector('.grab-carousel-next');
    if (!tabs.length || !carouselRoot || !track || !prevBtn || !nextBtn) return;

    var currentSet = 'drying';
    var currentIndex = 0;

    function setTabVisual(tab, active) {
      var icon = tab.querySelector('svg');
      var label = tab.querySelector('span');
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('data-state', active ? 'active' : 'inactive');
      tab.style.backgroundColor = active ? '#d58d6e' : '#ffffff';
      if (icon) icon.style.color = active ? '#222428' : '#d58d6e';
      if (label) label.style.color = active ? '#222428' : '#d58d6e';
    }

    function visibleCount() {
      return window.innerWidth >= 1024 ? 3 : 1;
    }

    function buildNav(items) {
      if (!nav) return;
      nav.innerHTML = '';
      items.forEach(function(item) {
        var li = document.createElement('li');
        var link = document.createElement('a');
        link.href = item.href;
        link.textContent = item.label;
        li.appendChild(link);
        nav.appendChild(li);
      });
    }

    function renderSlides(items) {
      track.innerHTML = '';
      items.forEach(function(item) {
        var slide = document.createElement('div');
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'slide');
        slide.className = 'min-w-0 shrink-0 grow-0 basis-full pl-2 md:pl-4 lg:basis-1/3';
        slide.innerHTML = '<article><a class="grab-service-card group relative flex min-h-[329.68px] w-full flex-col items-start justify-end overflow-hidden rounded-xl bg-cover bg-center bg-no-repeat p-5 md:h-auto md:min-h-[400px] md:rounded-2xl md:p-6" style="background-image:linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, rgba(0, 0, 0, 0.37) 37%), url(' + item.image + ')" aria-label="View ' + item.label.replace(/"/g, '&quot;') + ' service" href="' + item.href + '"><h3 class="grab-service-label m-0 w-full font-pairing-primary text-2xl font-semibold leading-8 tracking-[-0.48px] text-white opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">' + item.label + '</h3></a></article>';
        track.appendChild(slide);
      });
    }

    function updateCarousel() {
      var items = currentSet === 'drying' ? dryingServices : cleanupServices;
      var visible = visibleCount();
      var maxIndex = Math.max(0, items.length - visible);
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;
      track.style.transition = 'transform 0.3s ease';
      track.style.transform = 'translate3d(' + -(currentIndex * (100 / visible)) + '%, 0, 0)';
      prevBtn.disabled = currentIndex <= 0;
      nextBtn.disabled = currentIndex >= maxIndex;
    }

    function activate(which) {
      currentSet = which;
      currentIndex = 0;
      var items = which === 'drying' ? dryingServices : cleanupServices;
      setTabVisual(tabs[0], which === 'drying');
      setTabVisual(tabs[1], which === 'cleanup');
      buildNav(items);
      renderSlides(items);
      updateCarousel();
    }

    tabs[0].addEventListener('click', function(e) {
      e.preventDefault();
      activate('drying');
    });
    tabs[1].addEventListener('click', function(e) {
      e.preventDefault();
      activate('cleanup');
    });

    prevBtn.addEventListener('click', function() {
      currentIndex -= 1;
      updateCarousel();
    });
    nextBtn.addEventListener('click', function() {
      currentIndex += 1;
      updateCarousel();
    });
    window.addEventListener('resize', updateCarousel);

    activate('drying');
  }

  initFaqAccordions();
  initServiceTabs();
});
</script>"""


SCRIPT_TAG_RE = re.compile(r"<script\b[\s\S]*?</script>", re.IGNORECASE)


def git_show_html(path: Path) -> str:
    rel = path.as_posix()
    return subprocess.check_output(
        ["git", "show", f"{BASE_COMMIT}:{rel}"],
        text=True,
        encoding="utf-8",
        errors="ignore",
    )


def ensure_viewport(html: str) -> str:
    if 'name="viewport"' in html or "name='viewport'" in html:
        return re.sub(
            r'<meta[^>]+name=["\']viewport["\'][^>]*>',
            VIEWPORT,
            html,
            count=1,
            flags=re.IGNORECASE,
        )

    head_match = re.search(r"<head[^>]*>", html, flags=re.IGNORECASE)
    if head_match:
        pos = head_match.end()
        return html[:pos] + VIEWPORT + html[pos:]

    return VIEWPORT + html


def ensure_favicon(html: str) -> str:
    if 'rel="icon"' in html or "rel='icon'" in html:
        return re.sub(
            r'<link[^>]+rel=["\']icon["\'][^>]*>',
            FAVICON,
            html,
            count=1,
            flags=re.IGNORECASE,
        )

    head_close = re.search(r"</head>", html, flags=re.IGNORECASE)
    if head_close:
        return html[:head_close.start()] + FAVICON + html[head_close.start():]

    return FAVICON + html


def remove_crashing_scripts(html: str) -> tuple[str, int]:
    removed = 0
    rebuilt = []
    cursor = 0

    for match in SCRIPT_TAG_RE.finditer(html):
        tag = match.group(0)
        lower = tag.lower()
        should_remove = (
            "/_next/static/chunks/" in lower
            or "self.__next_f.push" in tag
            or "$RC(" in tag
            or "$RC=" in tag
        )
        rebuilt.append(html[cursor:match.start()])
        if should_remove:
            removed += 1
        else:
            rebuilt.append(tag)
        cursor = match.end()

    rebuilt.append(html[cursor:])
    return "".join(rebuilt), removed


def inject_script(html: str) -> str:
    if INTERACTIVITY_SCRIPT in html:
        html = html.replace(INTERACTIVITY_SCRIPT, "")

    body_close = re.search(r"</body>", html, flags=re.IGNORECASE)
    if body_close:
        return html[:body_close.start()] + INTERACTIVITY_SCRIPT + html[body_close.start():]
    return html + INTERACTIVITY_SCRIPT


def remove_orphan_stream_fragments(html: str) -> str:
    patterns = [
        r'<!--\$\-\-><!--\/\$\-\->\s*[0-9a-z]+:\{\\\"customCode\\\":[\s\S]*?\]\)</script>',
        r'\s*[0-9a-z]+:\{\\\"customCode\\\":[\s\S]*?\]\)</script>',
    ]
    for pattern in patterns:
        html = re.sub(pattern, "", html, flags=re.IGNORECASE)
    return html


def rewrite_blog_links(html: str) -> str:
    return BLOG_LINK_RE.sub(r"\1\2\3", html)


def local_image_path(url: str) -> str:
    decoded = unquote(url)
    if decoded.startswith("/"):
        return decoded

    parsed = urlparse(decoded)
    filename = Path(parsed.path).name
    if not filename:
        return decoded

    if parsed.netloc.lower() == "ik.imagekit.io":
        return f"/images/{filename}"
    if parsed.netloc.lower() == "procoatconstructionllc.com":
        return parsed.path or decoded

    return decoded


def localize_image_urls(html: str) -> str:
    html = NEXT_IMAGE_PRELOAD_RE.sub("", html)
    html = TRACKING_PRELOAD_RE.sub("", html)
    html = IK_PRECONNECT_RE.sub("", html)
    html = NEXT_IMAGE_RE.sub(lambda match: local_image_path(match.group(1)), html)
    html = IMAGEKIT_URL_RE.sub(lambda match: f"/images/{match.group(1)}", html)
    return html


def remove_tracking_scripts(html: str) -> str:
    return TRACKING_SCRIPT_RE.sub("", html)


def clean_html(html: str, rewrite_blog_article_links: bool = False) -> tuple[str, int]:
    html, removed = remove_crashing_scripts(html)
    html = remove_orphan_stream_fragments(html)
    html = remove_tracking_scripts(html)
    html = localize_image_urls(html)
    html = ensure_viewport(html)
    html = ensure_favicon(html)
    if rewrite_blog_article_links:
        html = rewrite_blog_links(html)
    html = inject_script(html)
    return html, removed


def resolve_targets(targets: list[str] | None) -> list[Path]:
    if not targets:
        return HTML_FILES

    files: set[Path] = set()
    for target in targets:
        path = ROOT / target
        if path.is_dir():
            files.update(path.rglob("index.html"))
        elif path.is_file() and path.suffix.lower() == ".html":
            files.add(path)
    return sorted(files)


def process_files(
    html_files: list[Path],
    source: str,
    rewrite_blog_article_links: bool,
) -> tuple[int, int]:
    total_removed = 0
    for html_file in html_files:
        if source == "git":
            html = git_show_html(html_file)
        else:
            html = html_file.read_text(encoding="utf-8", errors="ignore")

        html, removed = clean_html(
            html,
            rewrite_blog_article_links=rewrite_blog_article_links,
        )
        html_file.write_text(html, encoding="utf-8")
        total_removed += removed

    return len(html_files), total_removed


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--source",
        choices=("git", "current"),
        default="git",
        help="Use HTML from the base git commit or current files on disk.",
    )
    parser.add_argument(
        "--targets",
        nargs="*",
        help="Optional directories or HTML files to process.",
    )
    parser.add_argument(
        "--rewrite-blog-links",
        action="store_true",
        help="Rewrite absolute blog article hrefs to local root-relative paths.",
    )
    args = parser.parse_args()

    html_files = resolve_targets(args.targets)
    processed, total_removed = process_files(
        html_files,
        source=args.source,
        rewrite_blog_article_links=args.rewrite_blog_links,
    )

    print(f"HTML files processed: {processed}")
    print(f"Next.js/runtime script tags removed: {total_removed}")


if __name__ == "__main__":
    main()
