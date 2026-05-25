<?php
// Lock Plz — entry point (lockplz.com).
// Kept as .php so future server-side features (shareable links, premium templates,
// analytics) can be added without restructuring. No server logic yet — static shell.
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Lock Plz</title>
<link rel="stylesheet" href="assets/css/base.css">
<link rel="stylesheet" href="assets/css/form.css">
</head>
<body>
  <main id="launcher" class="launcher">
    <div class="launcher-card">
      <h1>🔒 Lock Plz</h1>
      <p class="tagline">Someone left their screen unlocked.</p>

      <form id="launch-form" autocomplete="off">
        <label>
          <span>Their name</span>
          <input name="name" type="text" required placeholder="e.g. Bob" maxlength="40">
        </label>

        <label>
          <span>Boss / HR name <em>(optional)</em></span>
          <input name="boss" type="text" placeholder="e.g. Alice" maxlength="40">
        </label>

        <label>
          <span>Template</span>
          <select name="template" id="template-select"></select>
        </label>

        <label id="tone-row">
          <span>Tone</span>
          <select name="tone">
            <option value="safe">Safe (workplace-friendly)</option>
            <option value="spicy">Spicy (edgier)</option>
          </select>
        </label>

        <button type="submit" class="launch-btn">Launch 🚀</button>
        <p class="hint">Tip: double-click the page after launch to go fullscreen.</p>
      </form>
    </div>
  </main>

  <div id="stage" class="stage" hidden></div>

  <script type="module" src="assets/js/app.js"></script>
</body>
</html>
