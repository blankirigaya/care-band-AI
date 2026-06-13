package com.example.myapplication

import android.app.Application
import com.BV.LinearGradient.LinearGradientPackage
import com.example.myapplication.watchbridge.WatchEventsPackage
import com.example.myapplication.voice.VoiceRecorderPackage
import com.facebook.react.ReactApplication
import com.facebook.react.ReactNativeHost
import com.facebook.react.ReactPackage
import com.facebook.react.defaults.DefaultReactNativeHost
import com.facebook.react.shell.MainReactPackage
import com.facebook.soloader.SoLoader
import com.horcrux.svg.SvgPackage

class MainApplication : Application(), ReactApplication {
    override val reactNativeHost: ReactNativeHost =
        object : DefaultReactNativeHost(this) {
            override fun getUseDeveloperSupport(): Boolean = BuildConfig.DEBUG

            override fun getPackages(): List<ReactPackage> =
                listOf(
                    MainReactPackage(),
                    WatchEventsPackage(),
                    VoiceRecorderPackage(),
                    SvgPackage(),
                    LinearGradientPackage(),
                )

            override fun getJSMainModuleName(): String = "index"

            override val isNewArchEnabled: Boolean = false

            override val isHermesEnabled: Boolean = true
        }

    override fun onCreate() {
        super.onCreate()
        SoLoader.init(this, false)
    }
}
