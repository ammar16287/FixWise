package com.ammar.fixwise

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.LinearLayout
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

/** Shows the app's own screens from assets/ (no internet needed) and gives them saving, sharing and ads. */
class MainActivity : ComponentActivity() {

    private lateinit var web: WebView
    private lateinit var ads: Ads
    private lateinit var root: LinearLayout

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge(SystemBarStyle.dark(Color.TRANSPARENT), SystemBarStyle.dark(Color.TRANSPARENT))

        val board = getColor(R.color.board)
        web = WebView(this)
        web.setBackgroundColor(board)
        web.overScrollMode = View.OVER_SCROLL_NEVER
        web.settings.javaScriptEnabled = true
        web.webViewClient = object : WebViewClient() {
            // Only the app's own page may open here.
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest) = true

            override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
                recreate()
                return true
            }
        }

        val adPlace = FrameLayout(this)
        adPlace.setBackgroundColor(Color.WHITE)
        adPlace.visibility = View.GONE
        ads = Ads(this, adPlace)

        root = LinearLayout(this)
        root.orientation = LinearLayout.VERTICAL
        root.setBackgroundColor(board)
        root.addView(web, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f))
        root.addView(adPlace, LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))
        setContentView(root)

        // Keep the screens clear of the status bar, navigation bar, camera cut-out and keyboard.
        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or
                WindowInsetsCompat.Type.displayCutout() or WindowInsetsCompat.Type.ime())
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            WindowInsetsCompat.CONSUMED
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                web.evaluateJavascript("window.appBack ? appBack() : false") { handled ->
                    if (handled != "true") finish()
                }
            }
        })

        web.addJavascriptInterface(Bridge(), "Native")
        web.loadUrl("file:///android_asset/index.html")
        ads.start()
    }

    override fun onResume() {
        super.onResume()
        web.onResume()
        ads.resume()
    }

    override fun onPause() {
        ads.pause()
        web.onPause()
        super.onPause()
    }

    override fun onDestroy() {
        ads.destroy()
        (web.parent as? ViewGroup)?.removeView(web)
        web.destroy()
        super.onDestroy()
    }

    private fun open(intent: Intent) {
        try {
            startActivity(intent)
        } catch (e: ActivityNotFoundException) {
            // No app on this phone can open it.
        }
    }

    /** What app.js can call as "Native". These calls arrive on a background thread. */
    private inner class Bridge {
        private val store = getSharedPreferences("fixwise", Context.MODE_PRIVATE)

        @JavascriptInterface
        fun load(): String = store.getString("db", "") ?: ""

        @JavascriptInterface
        fun save(json: String) {
            store.edit().putString("db", json).apply()
        }

        @JavascriptInterface
        fun share(text: String) = runOnUiThread {
            val send = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text)
            open(Intent.createChooser(send, getString(R.string.share_title)))
        }

        /** showAds: list screens only. stayAwake: the phone does not sleep while a repair is open. */
        @JavascriptInterface
        fun screen(showAds: Boolean, stayAwake: Boolean) = runOnUiThread {
            ads.show(showAds)
            if (stayAwake) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        }

        /** The person has just finished a repair and left the "Well done!" screen. */
        @JavascriptInterface
        fun repairDone() = runOnUiThread { ads.showBetweenRepairs() }

        @JavascriptInterface
        fun policy() = runOnUiThread {
            open(Intent(Intent.ACTION_VIEW, Uri.parse(getString(R.string.privacy_policy_url))))
        }

        @JavascriptInterface
        fun adChoices(): Boolean = ads.choicesNeeded

        @JavascriptInterface
        fun showAdChoices() = runOnUiThread { ads.showChoices() }

        /** True when the phone is in dark mode, for the "System" theme. */
        @JavascriptInterface
        fun isDark(): Boolean = night(resources.configuration)

        /** The colour behind the status bar, so it matches the app's header in every theme. */
        @JavascriptInterface
        fun bars(color: String) = runOnUiThread {
            try {
                val c = Color.parseColor(color)
                root.setBackgroundColor(c)
                web.setBackgroundColor(c)
            } catch (e: IllegalArgumentException) {
                // Not a colour; keep the current one.
            }
        }

        /** The Exit button: close FixWise and take it out of the recent apps. */
        @JavascriptInterface
        fun exit() = runOnUiThread { finishAndRemoveTask() }
    }

    private fun night(c: Configuration) =
        c.uiMode and Configuration.UI_MODE_NIGHT_MASK == Configuration.UI_MODE_NIGHT_YES

    // uiMode is in the manifest's configChanges, so a dark-mode switch arrives here instead of restarting the screen.
    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        web.evaluateJavascript("window.appTheme && appTheme()", null)
    }
}
