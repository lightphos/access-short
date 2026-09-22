<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Access</title>
    <style src="./app.css"></style>
  </head>

  <body class="bg-linear-to-br from-blue-50 to-indigo-100 min-h-screen p-8">
     <div class="max-w-md mx-auto mb-5">

        <form id="sif" class="bg-white rounded-2xl shadow-xl p-8 space-y-5 border border-gray-100">
            <h2 class="font-bold text-center">Access</h2>
            <h2 class="text-3xl font-bold text-center text-gray-800">Sign In</h2>
            <inp lbl='Username' ph='Enter username' ty='email' cls='frm-inp mb-5'></inp>
            <inp lbl='Password' ph='Enter password' ty='password' cls='frm-inp mb-5'></inp>
            <btn txt="Submit" cls="frm-btn" clk="submitForm()"></btn>
            <p/>
  
            <div class="text-center text-sm text-gray-600">
              Don't have an account?
              <a href="#" onclick="" class="frm-sign">Sign Up</a>
            </div>
        </form>

     </div>
  </body>

<script type="module">
    import { inp, btn, tgl } from '@reuelworks/short';

    const toggle = tgl({ details: true, panel: false });

    return { inp };
</script>

</html>