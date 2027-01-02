<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Home — Access</title>
    <style src="./app.css"></style>
  </head>

  <body class="bg-linear-to-br from-blue-50 to-indigo-100 min-h-screen p-8">
    <main class="max-w-md mx-auto mb-5">
      <section id="home-panel" class="auth-card hidden" aria-labelledby="home-title">
        <div class="text-center">
          <apptitle />
          <cmp id="home-avatar" cls="home-avatar" aria-hidden="true" />
          <cmp id="home-title" txt="Welcome back!" cls="hdr-sh" hdr="1"></cmp>
          <alert kind="success" txt="You are signed in." cls="home-subtitle"></alert>
        </div>

        <div class="home-user">
          <cmp txt="Signed in as" cls="auth-label"></cmp>
          <p id="home-username" class="home-username"></p>
          <p id="home-user-id" class="auth-help"></p>
        </div>

        <div id="signout-btn">
          <btn txt="Sign Out" cls="frm-btn btn-signout"></btn>
        </div>
      </section>
    </main>

    <script type="module">
      import { alert, btn, cmp } from '@reuelworks/short';
      import { apptitle } from './app.js';
      return { alert, apptitle, btn, cmp };
    </script>
    <script type="module" src="./home.js"></script>
  </body>
</html>
