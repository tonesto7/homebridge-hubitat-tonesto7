// devices/AirQuality.js
export class AirQuality {
  constructor(platform) {
    this.logManager = platform.logManager;
    this.Service = platform.Service;
    this.Characteristic = platform.Characteristic;
    this.generateSrvcName = platform.generateSrvcName;
  }

  static relevantAttributes = [
    "airQualityIndex",
    "status",
    "battery",
    "pm25",
    "tamper",
  ];

  configure(accessory) {
    this.logManager.logDebug(
      `Configuring Air Quality Sensor for ${accessory.displayName}`,
    );
    const svc = accessory.getOrAddService(
      this.Service.AirQualitySensor,
      accessory.displayName,
      "airQuality",
    );
    const devData = accessory.context.deviceData;

    svc.setCharacteristic(
      this.Characteristic.StatusFault,
      this.Characteristic.StatusFault.NO_FAULT,
    );

    this._configureAirQuality(accessory, svc, devData);
    this._configureStatusActive(accessory, svc, devData);
    this._configureStatusLowBattery(accessory, svc, devData);
    this._configurePM25Density(accessory, svc, devData);
    this._configureStatusTampered(accessory, svc, devData);

    return accessory;
  }

  _configureAirQuality(accessory, svc, devData) {
    accessory.getOrAddCharacteristic(svc, this.Characteristic.AirQuality, {
      getHandler: () =>
        this._getAirQualityState(devData.attributes.airQualityIndex),
    });
  }

  _configureStatusActive(accessory, svc, devData) {
    accessory.getOrAddCharacteristic(svc, this.Characteristic.StatusActive, {
      getHandler: () => this._getStatusActive(devData.status),
    });
  }

  _configureStatusLowBattery(accessory, svc, devData) {
    accessory.getOrAddCharacteristic(
      svc,
      this.Characteristic.StatusLowBattery,
      {
        preReqChk: () => accessory.hasCapability("Battery"),
        getHandler: () => this._getStatusLowBattery(devData.attributes.battery),
        removeIfMissingPreReq: true,
      },
    );
  }

  _configurePM25Density(accessory, svc, devData) {
    accessory.getOrAddCharacteristic(svc, this.Characteristic.PM2_5Density, {
      preReqChk: () => accessory.hasAttribute("pm25"),
      getHandler: () => this._getPM25Density(devData.attributes.pm25),
      removeIfMissingPreReq: true,
    });
  }

  _configureStatusTampered(accessory, svc, devData) {
    accessory.getOrAddCharacteristic(svc, this.Characteristic.StatusTampered, {
      preReqChk: () => accessory.hasCapability("TamperAlert"),
      getHandler: () => this._getStatusTampered(devData.attributes.tamper),
      removeIfMissingPreReq: true,
    });
  }

  _getAirQualityState(aqi) {
    if (!aqi || isNaN(aqi)) return this.Characteristic.AirQuality.UNKNOWN;
    aqi = parseInt(aqi);
    if (aqi <= 50) return this.Characteristic.AirQuality.EXCELLENT;
    else if (aqi <= 100) return this.Characteristic.AirQuality.GOOD;
    else if (aqi <= 150) return this.Characteristic.AirQuality.FAIR;
    else if (aqi <= 200) return this.Characteristic.AirQuality.INFERIOR;
    else return this.Characteristic.AirQuality.POOR;
  }

  _getStatusActive(status) {
    return status !== "OFFLINE" && status !== "INACTIVE";
  }

  _getStatusLowBattery(battery) {
    return battery < 20
      ? this.Characteristic.StatusLowBattery.BATTERY_LEVEL_LOW
      : this.Characteristic.StatusLowBattery.BATTERY_LEVEL_NORMAL;
  }

  _getPM25Density(pm25) {
    const val = parseFloat(pm25);
    return this.clampValue(val, 0, 1000);
  }

  _getStatusTampered(tamper) {
    return tamper === "detected"
      ? this.Characteristic.StatusTampered.TAMPERED
      : this.Characteristic.StatusTampered.NOT_TAMPERED;
  }

  clampValue(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  // Handle attribute updates
  handleAttributeUpdate(accessory, update) {
    const { attribute, value } = update;
    this.logManager.logDebug(
      `AirQuality | ${accessory.displayName} | Attribute update: ${attribute} = ${value}`,
    );
    if (!AirQuality.relevantAttributes.includes(attribute)) return;

    const svc = accessory.getService(
      this.Service.AirQualitySensor,
      this.generateSrvcName(accessory.displayName, "Air Quality"),
    );
    if (!svc) return;

    accessory.updateCharacteristicIfPresent(svc, this.Characteristic.StatusActive, this._getStatusActive(accessory.context.deviceData.status));

    switch (attribute) {
      case "airQualityIndex":
        accessory.updateCharacteristicIfPresent(svc, this.Characteristic.AirQuality, this._getAirQualityState(value));
        break;
      case "battery":
        // getCharacteristic() would re-add a StatusLowBattery removed because Battery was filtered out
        if (svc.testCharacteristic(this.Characteristic.StatusLowBattery)) {
          accessory.updateCharacteristicIfPresent(svc, this.Characteristic.StatusLowBattery, this._getStatusLowBattery(value));
        }
        break;
      case "pm25":
        // only update characteristics configure() kept; getCharacteristic() would re-add removed ones
        if (svc.testCharacteristic(this.Characteristic.PM2_5Density)) {
          accessory.updateCharacteristicIfPresent(svc, this.Characteristic.PM2_5Density, this._getPM25Density(value));
        }
        break;
      case "tamper":
        if (svc.testCharacteristic(this.Characteristic.StatusTampered)) {
          accessory.updateCharacteristicIfPresent(svc, this.Characteristic.StatusTampered, this._getStatusTampered(value));
        }
        break;
      default:
        this.logManager.logWarn(
          `AirQuality | ${accessory.displayName} | Unhandled attribute update: ${attribute} = ${value}`,
        );
    }
  }
}
