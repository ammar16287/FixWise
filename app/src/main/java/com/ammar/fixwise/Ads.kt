package com.ammar.fixwise

import android.app.Activity
import android.view.View
import android.widget.FrameLayout
import com.google.android.gms.ads.AdError
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.AdSize
import com.google.android.gms.ads.AdView
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.MobileAds
import com.google.android.gms.ads.RequestConfiguration
import com.google.android.gms.ads.interstitial.InterstitialAd
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback
import com.google.android.ump.ConsentInformation
import com.google.android.ump.ConsentRequestParameters
import com.google.android.ump.UserMessagingPlatform

/**
 * Google AdMob:
 * - One small banner under the list screens. It is hidden while someone works on a repair.
 * - One full-screen ad after a finished repair, at most every 3 minutes. Never during a repair.
 */
class Ads(private val activity: Activity, private val place: FrameLayout) {

    private val consent: ConsentInformation = UserMessagingPlatform.getConsentInformation(activity)
    private var started = false
    private var banner: AdView? = null
    private var wanted = false
    private var between: InterstitialAd? = null
    private var loadingBetween = false
    private var lastShown = System.currentTimeMillis()

    /** True when the law needs an "Ad choices" button. Read from the web page's thread. */
    @Volatile
    var choicesNeeded = false
        private set

    /** Asks for consent where the law needs it (for example in Europe), then loads ads. */
    fun start() {
        val params = ConsentRequestParameters.Builder().build()
        consent.requestConsentInfoUpdate(activity, params,
            { UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity) { begin() } },
            { begin() })
        begin()
    }

    private fun begin() {
        choicesNeeded = consent.privacyOptionsRequirementStatus ==
            ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED
        // Google's test app id has no consent message, so debug builds don't wait for one.
        if (started || !(consent.canRequestAds() || BuildConfig.DEBUG)) return
        started = true
        MobileAds.setRequestConfiguration(RequestConfiguration.Builder()
            .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_T).build())
        MobileAds.initialize(activity) { activity.runOnUiThread { load(); loadBetween() } }
    }

    private fun load() {
        if (banner != null || activity.isDestroyed) return
        val metrics = activity.resources.displayMetrics
        val width = (metrics.widthPixels / metrics.density).toInt()
        val view = AdView(activity)
        view.adUnitId = BuildConfig.AD_BANNER
        view.setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(activity, width))
        place.addView(view)
        banner = view
        show(wanted)
        view.loadAd(AdRequest.Builder().build())
    }

    private fun loadBetween() {
        if (!started || loadingBetween || between != null || activity.isDestroyed) return
        loadingBetween = true
        InterstitialAd.load(activity, BuildConfig.AD_INTERSTITIAL, AdRequest.Builder().build(),
            object : InterstitialAdLoadCallback() {
                override fun onAdLoaded(ad: InterstitialAd) { between = ad; loadingBetween = false }
                override fun onAdFailedToLoad(error: LoadAdError) { between = null; loadingBetween = false }
            })
    }

    /** After a finished repair. Shows nothing if an ad was shown in the last 3 minutes. */
    fun showBetweenRepairs() {
        if (System.currentTimeMillis() - lastShown < 3 * 60_000) return
        val ad = between
        if (ad == null) { loadBetween(); return }
        between = null
        ad.fullScreenContentCallback = object : FullScreenContentCallback() {
            override fun onAdDismissedFullScreenContent() { lastShown = System.currentTimeMillis(); loadBetween() }
            override fun onAdFailedToShowFullScreenContent(error: AdError) { loadBetween() }
        }
        ad.show(activity)
    }

    fun show(on: Boolean) {
        wanted = on
        place.visibility = if (on && banner != null) View.VISIBLE else View.GONE
    }

    fun showChoices() = UserMessagingPlatform.showPrivacyOptionsForm(activity) { }

    fun resume() { banner?.resume() }
    fun pause() { banner?.pause() }
    fun destroy() { banner?.destroy() }
}
