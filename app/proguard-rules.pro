# app.js calls these through window.Native. Keep every method marked @JavascriptInterface.
-keepclassmembers class com.ammar.fixwise.MainActivity$Bridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes JavascriptInterface
