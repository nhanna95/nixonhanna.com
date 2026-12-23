// Dev-only editor for the home page's words. index.astro inlines this file in `astro dev` only.
// "Edit text" makes every [data-edit] (one line) and [data-edit-blocks] (paragraphs) element
// editable in place; "Save" posts the cleaned HTML to /__edit/home (see astro.config.mjs),
// which writes src/data/home.json.
(function () {
    var fields = [].slice.call(document.querySelectorAll('[data-edit], [data-edit-blocks]'));
    if (!fields.length) return;
    var old = document.getElementById('home-edit-bar');
    if (old) old.remove();

    var root = document.documentElement;
    var editing = false;
    var dirty = false;
    var originals = [];

    if (!document.getElementById('home-edit-style')) {
        var style = document.createElement('style');
        style.id = 'home-edit-style';
        style.textContent = [
            '#home-edit-bar{position:fixed;right:1rem;bottom:1rem;z-index:1000;display:flex;gap:.5rem;align-items:center;padding:.45rem .55rem;border-radius:999px;background:#2b241d;color:#f6f1e7;font:500 13px/1 system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.25)}',
            '#home-edit-bar button{font:inherit;color:inherit;background:transparent;border:1px solid rgba(246,241,231,.35);border-radius:999px;padding:.45rem .8rem;cursor:pointer}',
            '#home-edit-bar button:hover{background:rgba(246,241,231,.12)}',
            '#home-edit-bar button.primary{background:#f6f1e7;color:#2b241d;border-color:#f6f1e7}',
            '#home-edit-bar .hint{opacity:.7;padding:0 .35rem;white-space:nowrap}',
            '@media (max-width:600px){#home-edit-bar .hint{display:none}}',
            '.home-editing [data-edit],.home-editing [data-edit-blocks]>*{outline:1px dashed rgba(120,100,80,.55);outline-offset:4px;border-radius:2px;cursor:text}',
            '.home-editing [data-edit]:focus,.home-editing [data-edit-blocks]:focus-within>*{outline-color:rgba(120,100,80,.95)}',
            '.home-editing [data-edit-blocks]{outline:none}',
            '.home-editing [data-edit-blocks]:empty::before{content:"(empty: type here)";opacity:.5}',
            // show the quote and its hidden aside one above the other instead of dissolving between them
            '.home-editing .epigraph-wrap{display:block;cursor:auto}',
            '.home-editing .epigraph-wrap>*{opacity:1!important;pointer-events:auto;margin-bottom:.6rem;transition:none}',
            '.home-editing #lately[hidden]{display:block}',
        ].join('\n');
        document.head.appendChild(style);
    }

    var bar = document.createElement('div');
    bar.id = 'home-edit-bar';
    document.body.appendChild(bar);

    function button(label, onClick, primary) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        if (primary) b.className = 'primary';
        b.addEventListener('click', onClick);
        return b;
    }

    function hint(text) {
        var s = document.createElement('span');
        s.className = 'hint';
        s.textContent = text;
        return s;
    }

    function renderBar(message) {
        bar.textContent = '';
        if (!editing) {
            if (message) bar.appendChild(hint(message));
            bar.appendChild(button('Edit text', start));
            return;
        }
        var mac = /Mac|iPhone|iPad/.test(navigator.platform);
        var mod = mac ? '\u2318' : 'Ctrl+';
        bar.appendChild(hint(message || mod + 'K link \u00b7 ' + mod + 'I italic \u00b7 ' + mod + 'S save'));
        bar.appendChild(button('Cancel', cancel));
        bar.appendChild(button('Save', save, true));
    }

    function isBlocks(el) {
        return el.hasAttribute('data-edit-blocks');
    }

    function start() {
        editing = true;
        dirty = false;
        originals = fields.map(function (el) { return el.innerHTML; });
        root.classList.add('home-editing');
        try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch (e) { }
        fields.forEach(function (el) { el.contentEditable = 'true'; el.spellcheck = true; });
        renderBar();
    }

    function stop() {
        editing = false;
        dirty = false;
        root.classList.remove('home-editing');
        fields.forEach(function (el) { el.removeAttribute('contenteditable'); });
    }

    function cancel() {
        if (dirty && !confirm('Discard your changes?')) return;
        fields.forEach(function (el, i) { el.innerHTML = originals[i]; });
        stop();
        renderBar();
    }

    // ---- Cleaning: keep only paragraphs, links, italics, bold ----
    var RENAME = { B: 'strong', I: 'em' };
    var KEEP = { A: 1, EM: 1, STRONG: 1 };

    function unwrap(node) {
        while (node.firstChild) node.parentNode.insertBefore(node.firstChild, node);
        node.remove();
    }

    function cleanInline(container) {
        [].slice.call(container.querySelectorAll('*')).forEach(function (node) {
            if (!node.parentNode) return;
            var tag = node.tagName;
            if (tag === 'BR') { node.replaceWith(document.createTextNode(' ')); return; }
            if (RENAME[tag]) {
                var swap = document.createElement(RENAME[tag]);
                while (node.firstChild) swap.appendChild(node.firstChild);
                node.replaceWith(swap);
                return;
            }
            if (!KEEP[tag]) { unwrap(node); return; }
            var href = node.getAttribute('href');
            var cls = node.getAttribute('class');
            var turbo = node.getAttribute('data-turbo');
            while (node.attributes.length) node.removeAttribute(node.attributes[0].name);
            if (tag !== 'A') return;
            if (!href) { unwrap(node); return; }
            node.setAttribute('href', href);
            if (cls) node.setAttribute('class', cls);
            if (/^https?:\/\//i.test(href)) {
                node.setAttribute('target', '_blank');
                node.setAttribute('rel', 'noopener');
            } else if (turbo) {
                node.setAttribute('data-turbo', turbo);
            }
        });
        // drop empty links / emphasis left behind by deleting their text
        [].slice.call(container.querySelectorAll('a, em, strong')).forEach(function (node) {
            if (!node.textContent.trim()) node.remove();
        });
        var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
        var text;
        while ((text = walker.nextNode())) text.nodeValue = text.nodeValue.replace(/\u00a0/g, ' ');
    }

    function cleaned(el) {
        var copy = el.cloneNode(true);
        if (!isBlocks(el)) {
            cleanInline(copy);
            return copy.innerHTML.replace(/\s+/g, ' ').trim();
        }
        // Each top-level block (or loose run of text) becomes one <p>.
        var paragraphs = [];
        var loose = null;
        [].slice.call(copy.childNodes).forEach(function (node) {
            var block = node.nodeType === 1 && /^(P|DIV|H[1-6]|LI|UL|OL|BLOCKQUOTE)$/.test(node.tagName);
            if (block) {
                loose = null;
                var p = document.createElement('p');
                while (node.firstChild) p.appendChild(node.firstChild);
                paragraphs.push(p);
            } else {
                if (!loose) { loose = document.createElement('p'); paragraphs.push(loose); }
                loose.appendChild(node);
            }
        });
        return paragraphs.map(function (p) {
            cleanInline(p);
            return p.innerHTML.replace(/\s+/g, ' ').trim();
        }).filter(Boolean).map(function (html) { return '<p>' + html + '</p>'; }).join('\n');
    }

    function save() {
        var data = {};
        fields.forEach(function (el) {
            data[el.getAttribute('data-edit') || el.getAttribute('data-edit-blocks')] = cleaned(el);
        });
        renderBar('Saving\u2026');
        fetch('/__edit/home', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
            .then(function (r) {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                // show exactly what was saved (the dev server usually reloads the page right after)
                fields.forEach(function (el) {
                    el.innerHTML = data[el.getAttribute('data-edit') || el.getAttribute('data-edit-blocks')];
                });
                stop();
                renderBar('Saved to src/data/home.json');
            })
            .catch(function (err) { renderBar('Save failed: ' + err.message); });
    }

    // ---- Links ----
    function editLink() {
        var sel = window.getSelection();
        if (!sel.rangeCount) return;
        var range = sel.getRangeAt(0).cloneRange();
        var node = sel.anchorNode;
        var link = node && (node.nodeType === 1 ? node : node.parentElement).closest('a');
        var url = prompt(link ? 'Link address (leave empty to remove the link)' : 'Link address', link ? link.getAttribute('href') : 'https://');
        if (url === null) return;
        url = url.trim();
        if (link) {
            if (url) link.setAttribute('href', url);
            else unwrap(link);
        } else {
            if (range.collapsed) { alert('Select the words to link first.'); return; }
            if (!url || url === 'https://') return;
            sel.removeAllRanges();
            sel.addRange(range);
            document.execCommand('createLink', false, url);
        }
        dirty = true;
    }

    fields.forEach(function (el) {
        el.addEventListener('input', function () { if (editing) dirty = true; });
        el.addEventListener('click', function (e) {
            if (editing && e.target.closest('a')) e.preventDefault(); // don't follow links while editing
        });
        el.addEventListener('paste', function (e) {
            if (!editing) return;
            e.preventDefault();
            var text = (e.clipboardData || window.clipboardData).getData('text/plain');
            if (!isBlocks(el)) text = text.replace(/\s*\n\s*/g, ' ');
            document.execCommand('insertText', false, text);
        });
        el.addEventListener('keydown', function (e) {
            if (!editing) return;
            var mod = e.metaKey || e.ctrlKey;
            if (e.key === 'Enter' && (!isBlocks(el) || e.shiftKey)) e.preventDefault(); // one line only / no soft breaks
            else if (mod && e.key.toLowerCase() === 'k') { e.preventDefault(); editLink(); }
            else if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); save(); }
            else if (mod && e.key.toLowerCase() === 'u') e.preventDefault(); // no underline
        });
    });

    window.addEventListener('beforeunload', function (e) {
        if (editing && dirty && document.body.contains(bar)) { e.preventDefault(); e.returnValue = ''; }
    });

    renderBar();
})();
