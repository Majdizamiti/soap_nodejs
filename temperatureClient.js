const soap = require('soap');
const WSDL_URL = 'http://localhost:8001/temperature?wsdl';

async function main() {
  try {
    const client = await soap.createClientAsync(WSDL_URL);
    console.log('✅ Client SOAP TemperatureService connecté !');
    console.log('🚀 Opérations disponibles:', Object.keys(client.TemperatureService.TemperaturePort));
    console.log('\n--- Tests des conversions ---\n');

    // Test Celsius to Fahrenheit (0°C -> 32°F)
    const fRes = await client.CelsiusToFahrenheitAsync({ celsius: 0 });
    console.log(`0°C en Fahrenheit: ${fRes[0].fahrenheit}°F`);

    // Test Celsius to Fahrenheit (100°C -> 212°F)
    const fRes2 = await client.CelsiusToFahrenheitAsync({ celsius: 100 });
    console.log(`100°C en Fahrenheit: ${fRes2[0].fahrenheit}°F`);

    // Test Fahrenheit to Celsius (32°F -> 0°C)
    const cRes = await client.FahrenheitToCelsiusAsync({ fahrenheit: 32 });
    console.log(`32°F en Celsius: ${cRes[0].celsius}°C`);

    // Test Celsius to Kelvin (0°C -> 273.15K)
    const kRes = await client.CelsiusToKelvinAsync({ celsius: 0 });
    console.log(`0°C en Kelvin: ${kRes[0].kelvin}K`);

  } catch (error) {
    console.error('❌ Erreur:', error.message);
  }
}

main();
