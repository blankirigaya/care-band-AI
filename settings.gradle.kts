pluginManagement {
    repositories {
        google {
            content {
                includeGroupByRegex("com\\.android.*")
                includeGroupByRegex("com\\.google.*")
                includeGroupByRegex("androidx.*")
            }
        }
        mavenCentral()
        gradlePluginPortal()
    }
}
plugins {
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.PREFER_SETTINGS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "My Application"
include(":mobile")
include(":wear")
include(":react-native-svg")
project(":react-native-svg").projectDir = file("node_modules/react-native-svg/android")
include(":react-native-linear-gradient")
project(":react-native-linear-gradient").projectDir = file("node_modules/react-native-linear-gradient/android")
