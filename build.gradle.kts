import com.android.build.api.dsl.LibraryExtension

// Top-level build file where you can add configuration options common to all sub-projects/modules.
plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.kotlin.compose) apply false
}

extra["compileSdkVersion"] = 36
extra["minSdkVersion"] = 36
extra["targetSdkVersion"] = 36

allprojects {
    configurations.configureEach {
        resolutionStrategy.dependencySubstitution {
            substitute(module("com.facebook.react:react-native"))
                .using(module("com.facebook.react:react-android:0.73.11"))
        }
    }
}

subprojects {
    if (name == "react-native-linear-gradient") {
        plugins.withId("com.android.library") {
            extensions.configure<LibraryExtension>("android") {
                namespace = "com.BV.LinearGradient"
                compileSdk = 36
                defaultConfig {
                    minSdk = 36
                }
            }
        }
    }
}
