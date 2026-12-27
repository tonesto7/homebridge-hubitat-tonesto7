## [Unreleased]

- [FIX] **Device Flags**: The "Lights (No Adaptive Lighting)" and fan 3/4/5/6-speed lists of the app now take effect; the plugin read `customflags`, but the app sends `deviceflags` (#262)
- [FIX] **Carbon Dioxide Sensor**: CO2 level read the wrong attribute (carbonDioxideMeasurement) and showed no value in HomeKit
- [FIX] **Air Quality Sensor**: Low-battery status follows the Battery capability, so "Remove Battery" removes it
- [FIX] **Adaptive Lighting**: Device refreshes no longer fail with "A Controller with the type/id ... was already added" for adaptive lighting bulbs (same issue as #261)
- [FIX] **Removed Characteristics**: Characteristics dropped by a removed capability (e.g. Remove Humidity/Battery, tamper) are now actually removed from cached accessories
- [FIX] **Attribute Updates**: Updates no longer silently re-add removed or never-configured characteristics (which appeared in HomeKit without handlers)
- [FIX] **Thermostat**: Cached cooling/heating threshold controls are removed when auto mode isn't supported (e.g. Cool Only / Heat Only)
- [FIX] **Homebridge Version**: Startup log and the status endpoint report the Homebridge release (e.g. 2.5.0) instead of the Homebridge API version (e.g. 2.7)
- [SECURITY] **Plugin Test Endpoint**: `/pluginTest` (unauthenticated) no longer returns the Hubitat access token or hub app URLs in its config output, and the web server no longer sends a wildcard CORS header, so other web pages can't read its responses
- [FIX] **Metrics Grace Period / Uptime**: The startup grace period duration and metrics uptime were measured from when the metrics file was first created (e.g. "ended after 17240184s"); they now use this process's start time
- [UPDATE] **Homebridge 2 / Node**: Supported Node versions now match Homebridge 2 (^22.12.0 || ^24 || ^26, plus ^20.18.0 for Homebridge 1.x), so Node 26 no longer triggers an engines warning; Node 18 is no longer listed
- [UPDATE] **Dev Dependencies**: Develop against Homebridge ^2.5.0 and @homebridge/hap-nodejs (replaces the unmaintained hap-nodejs package)
- [REMOVED] **Dead Code**: Removed the disabled Air Purifier, Energy Meter and Power Meter device types and the `CommunityTypes` library they relied on (it could not work with any current Homebridge), plus the unused `hap-nodejs-community-types` dependency. No visible change: these device types were never enabled
- [REMOVED] **Unused Libraries**: Removed `src/libs/HomeKitTypes.js`, `HomeKitTypes-Bridge.js` and `eve_types.js`, old v2-era copies of HAP-NodeJS/Eve type definitions that nothing imported (two could not even load)

## [3.0.6] - 2025-09-17

- [FIX] **Device Command Batching**: Fixed issue where device commands were not being batched correctly
- [FIX] **Adaptive Lighting**: Fixed issue where adaptive lighting wasn't being properly restored from cache after a reboot

## [3.0.5] - 2025-09-12

- [FIX] **Adaptive Lighting**: Fixed issue where adaptive lighting wasn't being properly restored from cache after a reboot

## [3.0.3] - 2025-09-08
- [UPDATE] **Metrics Dashboard**: Added aggregated metrics view and instance-specific metrics view


## [3.0.1] - 2025-09-08

- [NEW] **Advanced Metrics & Analytics Dashboard**: Complete metrics collection system with persistent storage, command tracking, device history, and real-time monitoring
- [NEW] **Better Performance**: Implemented device update batching and improved connection pooling for faster, more reliable communication
- [UPDATE] **Queue System Optimization**: Switched from persistent file-based queue to memory-based queue for better performance and reliability
- [UPDATE] **Health Check Timing**: Synchronized monitoring intervals with Hubitat app for better coordination
- [FIX] **Water Valve Accessory**: Fixed issue where switch service was incorrectly assigned when device has Valve capability
- [FIX] **Memory Management**: Optimized queue cleanup and removed old persistent queue files for better resource usage
- [FIX] **Platform Registration**: Fixed the issue where the platform was not registering correctly as a dynamic platform which prevented device changes after startup
- [REMOVE] **Legacy Queue Implementation**: Cleaned up old persistent queue system files and switched to memory-based approach


## [3.0.0] - 2025-09-07

- [NEW] Modular system with 30+ specialized device handlers (see src/devices).
- [NEW] Centralized configuration management restructured for better performance, reliability, and clarity.
- [NEW] Improved API communications between Homebridge and Hubitat.
- [NEW] Enhanced logging system.
- [NEW] Better device attribute and capability update management.
- [NEW] Direct connection handling through web server.
- [NEW] Support for Filter Status Devices.
- [NEW] Smart lighting features with adaptive brightness.
- [NEW] Selectable LED effects for supported devices.
- [NEW] Better support for multi-button devices.
- [NEW] More precise fan speed controls.
- [NEW] Improved temperature handling.
- [NEW] Improved thermostat logic and support for various scenarios.
- [NEW] Device commands will now be batched and queued efficiently.
- [NEW] Automatic retry system when operations fail.
- [NEW] Better error handling and recovery mechanisms.
- [NEW] Support for plugin health checks from the app which sends metrics to the hubitat app and displays in the app header.
- [NEW] More thorough attribute checking.
- [NEW] Object cleanup during plugin shutdown process.
- [UPDATE] Entire code base has been restructured using ES modules for improved performance and maintainability.
- [UPDATE] Standardized programming patterns.
- [UPDATE] Better organized and separated code components.
- [UPDATE] Improved device state handling.
- [FIX] Temperature conversion issues resolved.
- [FIX] Device state update problems corrected.
- [FIX] Memory leaks addressed.
- [FIX] Plugin and Device Error handling and logging improved for better debugging.