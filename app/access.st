<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="access-api-base" content="http://127.0.0.1:8777" />
    <title>Access</title>
    <style src="./app.css"></style>
  </head>

  <body class="bg-linear-to-br from-blue-50 to-indigo-100 min-h-screen p-8">
    <main class="max-w-md mx-auto mb-5" data-panel-toggle="${panelToggleProp}">
      <section id="signin-panel" class="auth-panel" aria-labelledby="signin-title">
        <form id="signin-form" class="auth-card" novalidate>
          <div class="text-center">
            <cmp txt="Access" cls="auth-eyebrow"></cmp>
            <cmp id="signin-title" txt="Sign In" cls="hdr-sh" hdr="1"></cmp>
          </div>

          <usr
            id="signin-username"
            username="Username"
            placeholder="Enter username"
            autocomplete="username"
            required="true"
            fieldcls="auth-field"
            lblcls="auth-label"
            cls="frm-inp"
          ></usr>

          <pwd
            id="signin-password"
            password="Password"
            placeholder="Enter password"
            autocomplete="current-password"
            required="true"
            fieldcls="auth-field"
            lblcls="auth-label"
            cls="frm-inp"
          ></pwd>

          <btn txt="Sign In" cls="frm-btn"></btn>
          <alert id="signin-status" kind="info" cls="auth-status hidden"></alert>

          <p class="auth-alt">
            Don't have an account?
            <span id="show-signup" onclick="${panelToggle.show('signup-panel')}">
              <lnk ref="#signup" txt="Sign Up" cls="frm-sign auth-link"></lnk>
            </span>
          </p>
        </form>
      </section>

      <section id="signup-panel" class="auth-panel hidden" aria-labelledby="signup-title">
        <form id="signup-form" class="auth-card" novalidate>
          <div class="text-center">
            <cmp txt="Access" cls="auth-eyebrow"></cmp>
            <cmp id="signup-title" txt="Sign Up" cls="hdr-sh" hdr="1"></cmp>
          </div>

          <usr
            id="signup-username"
            username="Username"
            placeholder="Choose a username"
            autocomplete="username"
            hint="3–32 characters, no spaces."
            hintcls="auth-help"
            required="true"
            fieldcls="auth-field"
            lblcls="auth-label"
            cls="frm-inp"
          ></usr>

          <pwd
            id="signup-password"
            password="Password"
            placeholder="Create a password"
            autocomplete="new-password"
            hint="At least 6 characters."
            hintcls="auth-help"
            required="true"
            fieldcls="auth-field"
            lblcls="auth-label"
            cls="frm-inp"
          ></pwd>

          <btn txt="Create Account" cls="frm-btn"></btn>
          <alert id="signup-status" kind="info" cls="auth-status hidden"></alert>

          <p class="auth-alt">
            Already have an account?
            <span id="show-signin" onclick="${panelToggle.hide('signin-panel')}">
              <lnk ref="#signin" txt="Sign In" cls="frm-sign auth-link"></lnk>
            </span>
          </p>
        </form>
      </section>
    </main>

    ${panelToggle.init}
    <script type="module">
      import { alert, btn, cmp, lnk, pwd, tgl, usr } from '@reuelworks/short';

      const panelToggle = tgl({
        'signin-panel': false,
        'signup-panel': true,
      });
      const panelToggleProp = (panelToggle.init.match(/__tgl:[a-z0-9]+/i) || [])[0] || '';

      return { alert, btn, cmp, lnk, panelToggle, panelToggleProp, pwd, usr };
    </script>
    <script type="module" src="./access.js"></script>
  </body>
</html>
