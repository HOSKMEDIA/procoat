import re
import subprocess
from pathlib import Path


ROOT = Path(".")
BASE_COMMIT = "87d33e4"
HTML_FILES = sorted(ROOT.rglob("index.html"))
VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1">'

INTERACTIVITY_SCRIPT = """<script>
document.addEventListener('DOMContentLoaded', function() {
  if (!document.getElementById('procoat-static-style')) {
    var style = document.createElement('style');
    style.id = 'procoat-static-style';
    style.textContent = 'html,body{max-width:100%;overflow-x:hidden;}img,svg,video,canvas,iframe{max-width:100%;height:auto;}';
    document.head.appendChild(style);
  }

  var serviceMap = {};
  document.querySelectorAll('a[href^="/services/"]').forEach(function(link) {
    var href = link.getAttribute('href');
    var text = (link.textContent || '').trim();
    if (href && text && !serviceMap[href]) {
      serviceMap[href] = text;
    }
  });
  var serviceEntries = Object.keys(serviceMap).map(function(href) { return [href, serviceMap[href]]; });

  function closeMobileMenu() {
    var overlay = document.getElementById('procoat-mobile-menu');
    if (overlay) overlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  function menuLink(href, text, css) {
    var a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    a.style.cssText = css;
    a.addEventListener('click', closeMobileMenu);
    return a;
  }

  document.querySelectorAll('.grab-navbar-variant-4-mobile-menu-button').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var overlay = document.getElementById('procoat-mobile-menu');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'procoat-mobile-menu';
        overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.96);overflow-y:auto;padding:20px;';

        var close = document.createElement('button');
        close.type = 'button';
        close.innerHTML = '&times;';
        close.setAttribute('aria-label', 'Close menu');
        close.style.cssText = 'position:fixed;top:16px;right:20px;color:white;font-size:40px;line-height:1;background:none;border:none;cursor:pointer;z-index:10001;';
        close.addEventListener('click', closeMobileMenu);
        overlay.appendChild(close);

        var list = document.createElement('div');
        list.style.cssText = 'display:flex;flex-direction:column;gap:0;padding-top:60px;';
        [
          ['/', 'Home'],
          ['/about-us', 'About Us'],
          ['/reviews', 'Reviews'],
          ['/gallery', 'Gallery'],
          ['/projects', 'Projects'],
          ['/contact-us', 'Contact'],
          ['/blog', 'Blog']
        ].forEach(function(item) {
          list.appendChild(menuLink(
            item[0],
            item[1],
            'color:white;font-size:18px;padding:16px;border-bottom:1px solid rgba(255,255,255,0.1);text-decoration:none;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;'
          ));
        });

        var heading = document.createElement('div');
        heading.textContent = 'Services';
        heading.style.cssText = 'color:rgb(213,141,110);font-size:14px;padding:20px 16px 8px;font-weight:700;text-transform:uppercase;letter-spacing:2px;';
        list.appendChild(heading);

        serviceEntries.forEach(function(item) {
          list.appendChild(menuLink(
            item[0],
            item[1],
            'color:rgba(255,255,255,0.75);font-size:15px;padding:12px 16px 12px 28px;border-bottom:1px solid rgba(255,255,255,0.05);text-decoration:none;font-weight:500;'
          ));
        });

        overlay.appendChild(list);
        document.body.appendChild(overlay);
      }
      overlay.style.display = 'block';
      document.body.style.overflow = 'hidden';
    });
  });

  function createDropdown(button) {
    var wrap = button.closest('[data-headlessui-state]') || button.parentElement;
    if (!wrap) return null;
    var existing = wrap.querySelector('.pc-dropdown');
    if (existing) return existing;

    var dropdown = document.createElement('div');
    dropdown.className = 'pc-dropdown';
    dropdown.style.cssText = 'display:none;position:absolute;top:100%;left:50%;transform:translateX(-50%);background:rgb(15,15,15);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:8px 0;min-width:280px;max-width:min(90vw,360px);z-index:100;box-shadow:0 10px 40px rgba(0,0,0,0.5);';

    serviceEntries.forEach(function(item) {
      var link = document.createElement('a');
      link.href = item[0];
      link.textContent = item[1];
      link.style.cssText = 'display:block;color:rgba(255,255,255,0.75);padding:10px 20px;text-decoration:none;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;';
      link.onmouseover = function() { this.style.background = 'rgba(213,141,110,0.15)'; this.style.color = 'rgb(213,141,110)'; };
      link.onmouseout = function() { this.style.background = 'none'; this.style.color = 'rgba(255,255,255,0.75)'; };
      dropdown.appendChild(link);
    });

    wrap.style.position = 'relative';
    wrap.appendChild(dropdown);
    return dropdown;
  }

  ['Drying & Repairs', 'Cleanup & Emergency'].forEach(function(label) {
    document.querySelectorAll('button, a').forEach(function(btn) {
      if ((btn.textContent || '').trim() !== label) return;
      if (btn.dataset.pcDropdownBound === '1') return;
      btn.dataset.pcDropdownBound = '1';
      var dropdown = createDropdown(btn);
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

  var carousel = document.querySelector('.grab-services-carousel .overflow-hidden .flex');
  var prevBtn = document.querySelector('.grab-carousel-prev');
  var nextBtn = document.querySelector('.grab-carousel-next');
  if (carousel && prevBtn && nextBtn) {
    var currentIndex = 0;
    var slides = carousel.querySelectorAll('[role="group"]');
    var total = slides.length;

    function visibleCount() { return window.innerWidth >= 1024 ? 3 : 1; }
    function updateCarousel() {
      var visible = visibleCount();
      var maxIndex = Math.max(0, total - visible);
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;
      carousel.style.transition = 'transform 0.3s ease';
      carousel.style.transform = 'translate3d(' + -(currentIndex * (100 / visible)) + '%, 0, 0)';
      prevBtn.disabled = currentIndex <= 0;
      nextBtn.disabled = currentIndex >= maxIndex;
    }

    prevBtn.addEventListener('click', function() { currentIndex -= 1; updateCarousel(); });
    nextBtn.addEventListener('click', function() { currentIndex += 1; updateCarousel(); });
    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }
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


def main() -> None:
    total_removed = 0
    for html_file in HTML_FILES:
        html = git_show_html(html_file)
        html, removed = remove_crashing_scripts(html)
        html = remove_orphan_stream_fragments(html)
        html = ensure_viewport(html)
        html = inject_script(html)
        html_file.write_text(html, encoding="utf-8")
        total_removed += removed

    print(f"HTML files processed: {len(HTML_FILES)}")
    print(f"Next.js/runtime script tags removed: {total_removed}")


if __name__ == "__main__":
    main()
