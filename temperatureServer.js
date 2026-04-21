const soap = require('soap');
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8001;

// Lire le fichier WSDL
const wsdlPath = path.join(__dirname, 'temperature.wsdl');
const wsdl = fs.readFileSync(wsdlPath, 'utf8');

// Implémentation des opérations du service
const temperatureService = {
  TemperatureService: {
    TemperaturePort: {
      CelsiusToFahrenheit: function(args) {
        const c = parseFloat(args.celsius);
        const f = c * 9/5 + 32;
        console.log(`CelsiusToFahrenheit: ${c}°C = ${f}°F`);
        return { fahrenheit: f };
      },
      FahrenheitToCelsius: function(args) {
        const f = parseFloat(args.fahrenheit);
        const c = (f - 32) * 5/9;
        console.log(`FahrenheitToCelsius: ${f}°F = ${c}°C`);
        return { celsius: c };
      },
      CelsiusToKelvin: function(args) {
        const c = parseFloat(args.celsius);
        const k = c + 273.15;
        console.log(`CelsiusToKelvin: ${c}°C = ${k}K`);
        return { kelvin: k };
      }
    }
  }
};

// Créer le service SOAP
soap.listen(app, '/temperature', temperatureService, wsdl, function() {
  console.log('🚀 Service TemperatureService initialisé');
});

// Démarrer le serveur Express
app.listen(PORT, function() {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`🚀 WSDL disponible sur http://localhost:${PORT}/temperature?wsdl`);
});
