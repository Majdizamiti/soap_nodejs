const soap = require('soap');
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8000;

// Lire le fichier WSDL
const wsdlPath = path.join(__dirname, 'calculator.wsdl');
const wsdl = fs.readFileSync(wsdlPath, 'utf8');

// Implémentation des opérations du service
const calculatorService = {
  CalculatorService: {
    CalculatorPort: {
      // Opération Addition
      Add: function(args) {
        const result = parseFloat(args.a) + parseFloat(args.b);
        console.log(`Add: ${args.a} + ${args.b} = ${result}`);
        return { result: result };
      },

      // Opération Soustraction
      Subtract: function(args) {
        const result = parseFloat(args.a) - parseFloat(args.b);
        console.log(`Subtract: ${args.a} - ${args.b} = ${result}`);
        return { result: result };
      },

      // Opération Multiplication
      Multiply: function(args) {
        const result = parseFloat(args.a) * parseFloat(args.b);
        console.log(`Multiply: ${args.a} * ${args.b} = ${result}`);
        return { result: result };
      },

      // Opération Division
      Divide: function(args) {
        if (parseFloat(args.b) === 0) {
          throw {
            Fault: {
              Code: { Value: 'DIVIDE_BY_ZERO' },
              Reason: { Text: 'Division par zéro impossible' }
            }
          };
        }
        const result = parseFloat(args.a) / parseFloat(args.b);
        console.log(`Divide: ${args.a} / ${args.b} = ${result}`);
        return { result: result };
      },

      // Opération Modulo
      Modulo: function(args) {
        if (parseFloat(args.b) === 0) {
          throw {
            Fault: {
              Code: { Value: 'MODULO_BY_ZERO' },
              Reason: { Text: 'Modulo par zéro impossible' }
            }
          };
        }
        const result = parseFloat(args.a) % parseFloat(args.b);
        console.log(`Modulo: ${args.a} % ${args.b} = ${result}`);
        return { result: result };
      },

      // Opération Puissance
      Power: function(args) {
        const a = parseFloat(args.a);
        const b = parseFloat(args.b);
        
        if (a === 0 && b < 0) {
          throw {
            Fault: {
              Code: { Value: 'POWER_ZERO_NEGATIVE' },
              Reason: { Text: 'Puissance de zéro avec exposant négatif impossible' }
            }
          };
        }
        
        const result = Math.pow(a, b);
        console.log(`Power: ${a} ^ ${b} = ${result}`);
        return { result: result };
      }
    }
  }
};

// Créer le service SOAP et attacher au serveur Express
const server = soap.listen(app, '/calculator', calculatorService, wsdl);

// Log des requêtes entrantes (debug)
server.log = function(type, data) {
  console.log(`[${type}]`, data);
};

// Démarrer le serveur HTTP
app.listen(PORT, function() {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`🚀 WSDL disponible sur http://localhost:${PORT}/calculator?wsdl`);
});
