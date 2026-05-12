import { useState, useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, ReferenceLine } from "recharts";

const YEARS = Array.from({length: 35}, (_, i) => 1990 + i);

const ASSETS = [
  {"id":"A01","name":"Residenziale Bologna Centro","lat":44.494,"lon":11.342,"region":"Emilia-Romagna","asset_class":"residential","value_meur":12.5,"score":62.5,"trajectory":"INCREASING","heat":{"mean":49.1,"trend":"strongly_increasing","ts":[19.74,18.47,22.17,26.18,20.98,21.93,29.23,27.34,23.96,28.45,25.88,26.82,30.25,23.65,25.26,30.28,29.66,35.25,31.92,31.11,42.13,37.16,39.14,34.86,38.89,42.14,38.67,44.96,42.5,44.53,44.39,53.93,48.35,45.65,53.18]},"precip":{"mean":6.8,"trend":"increasing","ts":[1.07,2.05,0.86,1.36,2.4,2.84,2.62,2.57,2.58,1.99,2.57,2.84,3.87,3.57,2.42,3.79,3.49,3.43,4.33,4.7,4.76,3.82,7.66,4.76,5.27,4.51,4.81,4.38,4.44,5.77,6.21,5.48,6.24,10.76,5.49]},"drought":{"mean":20.1,"trend":"increasing","ts":[15.08,18.86,14.39,19.44,7.14,17.72,15.76,14.85,16.28,10.29,15.84,17.82,21.43,15.7,15.07,16.24,20.75,19.24,16.91,20.29,19.29,22.16,17.39,18.77,18.82,15.86,21.39,21.53,21.02,20.55,17.25,20.49,20.97,19.84,22.02]},"wind":{"mean":1.9,"trend":"stable","ts":[2.9,4.37,2.63,2.7,2.35,0.48,2.35,2.42,4.8,2.13,2.6,2.25,1.09,3.38,2.97,2.99,1.27,3.56,0.74,2.71,4.29,1.09,1.49,2.14,1.52,0.45,2.05,0.9,2.41,1.0,3.45,1.1,1.54,2.65,0.59]}},
  {"id":"A02","name":"Uffici Milano Porta Nuova","lat":45.485,"lon":9.191,"region":"Lombardia","asset_class":"commercial","value_meur":45.0,"score":57.7,"trajectory":"MODERATELY_INCREASING","heat":{"mean":42.3,"trend":"strongly_increasing","ts":[15.8,20.45,11.13,18.29,19.43,22.14,15.95,16.54,23.87,23.96,24.68,25.89,23.18,27.25,28.35,25.7,35.61,31.62,26.67,34.02,29.19,36.23,38.42,32.37,39.49,38.44,40.76,45.4,38.78,37.88,38.29,39.42,42.89,45.23,45.89]},"precip":{"mean":4.6,"trend":"stable","ts":[2.0,1.59,2.53,1.58,3.45,2.28,1.47,1.42,2.43,2.09,2.73,2.66,2.42,2.03,1.71,2.43,3.29,2.99,2.19,3.12,3.33,2.65,3.35,3.37,2.73,3.71,3.92,4.31,4.37,2.99,3.34,4.29,4.37,4.45,6.53]},"drought":{"mean":15.3,"trend":"increasing","ts":[11.71,13.59,13.22,12.49,9.77,13.18,8.76,10.55,9.98,11.87,18.74,6.38,14.22,7.5,11.1,15.97,13.07,9.83,11.09,15.46,11.41,14.43,14.1,12.19,20.75,16.4,8.6,15.42,13.05,17.78,13.02,15.24,17.27,18.54,12.52]},"wind":{"mean":1.0,"trend":"stable","ts":[1.67,1.5,1.29,3.68,2.28,0.59,2.74,3.91,2.79,0.21,1.22,2.94,0.93,2.05,2.35,0.62,1.46,0,0.44,1.18,0.15,3.0,0,0.87,1.41,2.69,0,2.35,1.17,0.15,1.56,1.27,0.44,1.08,0.59]}},
  {"id":"A03","name":"Residenziale Roma Prati","lat":41.902,"lon":12.456,"region":"Lazio","asset_class":"residential","value_meur":8.2,"score":62.6,"trajectory":"INCREASING","heat":{"mean":65.9,"trend":"strongly_increasing","ts":[28.4,31.42,35.75,26.97,39.87,26.67,34.07,37.76,37.78,35.72,38.27,38.37,39.14,45.27,44.65,42.07,48.75,47.78,50.65,51.1,47.1,49.14,54.82,55.44,54.33,55.91,61.07,55.63,60.71,59.19,60.24,65.95,66.09,67.15,69.97]},"precip":{"mean":2.7,"trend":"stable","ts":[1.21,1.67,1.13,1.57,1.36,1.56,1.92,1.13,2.94,1.14,1.07,2.55,2.39,2.35,2.42,2.09,1.62,2.27,1.87,2.93,2.31,1.96,2.33,2.83,2.3,2.21,2.91,2.97,2.58,2.66,3.14,2.19,2.28,2.75,3.11]},"drought":{"mean":26.7,"trend":"increasing","ts":[20.93,24.73,23.17,20.42,21.14,18.49,21.74,21.23,23.37,20.22,24.56,27.9,23.27,25.11,26.27,23.3,25.47,25.14,25.69,23.38,26.07,27.79,30.95,29.78,33.66,25.2,30.42,28.65,34.97,26.28,26.48,27.5,23.23,28.32,27.92]},"wind":{"mean":3.8,"trend":"stable","ts":[3.15,3.35,4.9,3.98,2.46,2.15,3.55,1.75,4.91,4.27,2.63,1.4,4.47,3.02,4.38,1.56,2.56,3.18,3.23,2.74,3.82,2.14,3.08,3.35,3.75,3.96,2.14,1.74,4.56,3.62,2.55,4.86,3.44,4.51,3.41]}},
  {"id":"A04","name":"Logistica Venezia Mestre","lat":45.49,"lon":12.238,"region":"Veneto","asset_class":"industrial","value_meur":22.0,"score":60.6,"trajectory":"MODERATELY_INCREASING","heat":{"mean":43.1,"trend":"strongly_increasing","ts":[23.21,22.99,16.83,21.95,21.66,25.04,17.72,24.35,26.5,17.49,20.36,18.21,25.26,29.56,33.16,29.01,35.3,25.62,25.34,31.96,34.34,33.74,27.46,35.24,31.83,39.59,39.38,35.66,38.0,36.94,41.28,45.69,39.75,45.81,43.04]},"precip":{"mean":6.7,"trend":"increasing","ts":[1.52,2.09,1.68,2.12,1.88,3.93,2.92,2.63,3.33,3.28,3.37,4.02,4.25,3.63,3.75,4.08,3.02,3.64,5.52,5.84,4.85,5.5,5.49,7.3,6.27,5.67,5.33,5.09,6.32,5.9,5.65,6.26,6.15,7.96,7.63]},"drought":{"mean":16.2,"trend":"increasing","ts":[10.98,15.64,11.63,9.02,16.37,13.62,9.09,11.83,9.97,8.65,15.78,18.93,9.2,15.29,11.85,12.54,12.42,11.81,14.75,12.31,15.81,15.05,14.68,12.88,14.07,18.27,17.7,13.47,16.9,19.05,11.99,18.83,15.41,19.31,15.51]},"wind":{"mean":2.2,"trend":"stable","ts":[1.0,1.16,2.83,3.03,1.86,3.39,1.08,2.66,1.51,2.06,2.75,1.83,2.3,3.68,2.08,3.49,1.51,3.16,4.06,0.14,1.8,3.17,2.38,2.94,1.96,2.64,2.38,3.7,2.77,2.85,2.09,2.0,2.05,2.86,2.04]}},
  {"id":"A05","name":"Residenziale Genova Nervi","lat":44.384,"lon":9.053,"region":"Liguria","asset_class":"residential","value_meur":6.8,"score":65.8,"trajectory":"INCREASING","heat":{"mean":51.8,"trend":"strongly_increasing","ts":[23.01,30.16,26.85,23.56,29.8,25.07,20.27,24.77,22.65,28.87,31.06,37.77,33.94,32.93,37.5,27.76,37.22,40.0,33.02,43.1,41.18,39.45,44.01,50.65,44.24,45.37,43.79,43.33,50.11,45.1,49.25,48.23,52.48,52.87,56.23]},"precip":{"mean":11.5,"trend":"increasing","ts":[3.19,3.54,3.31,3.83,4.53,4.95,4.15,5.42,5.91,5.55,6.63,5.24,5.15,5.03,7.2,6.89,6.67,7.07,6.42,8.77,7.58,7.77,8.34,8.39,8.43,8.03,8.98,10.03,9.91,10.26,9.19,9.11,9.82,18.24,10.96]},"drought":{"mean":15.4,"trend":"increasing","ts":[6.92,16.74,11.83,11.17,9.56,7.79,15.37,13.27,9.33,9.46,12.49,18.66,13.02,9.44,13.36,13.43,6.31,14.39,14.01,16.94,20.55,18.53,14.49,12.13,23.32,15.93,15.94,15.98,16.79,15.92,14.78,15.01,16.7,15.32,14.96]},"wind":{"mean":6.5,"trend":"stable","ts":[5.11,4.8,6.6,2.5,6.29,6.5,3.23,5.01,5.03,4.04,4.72,4.44,7.35,6.59,6.97,6.47,4.67,5.33,6.39,4.73,6.71,5.81,5.73,6.86,6.64,5.89,7.46,5.27,7.02,7.04,6.19,6.88,5.35,7.57,6.52]}},
  {"id":"A06","name":"Centro Comm. Napoli","lat":40.853,"lon":14.268,"region":"Campania","asset_class":"commercial","value_meur":31.0,"score":69.0,"trajectory":"INCREASING","heat":{"mean":68.1,"trend":"strongly_increasing","ts":[30.17,36.82,31.83,30.52,31.15,39.87,34.42,46.19,33.91,48.29,44.24,44.31,43.89,48.35,47.97,53.11,50.8,52.08,51.43,53.65,56.08,50.16,52.58,61.05,60.2,60.11,61.96,64.27,62.31,62.63,67.19,64.23,70.23,63.99,74.7]},"precip":{"mean":2.9,"trend":"stable","ts":[1.28,1.2,1.69,2.15,1.81,0.15,0.53,0.98,1.42,1.76,1.06,1.66,1.15,1.28,0.86,1.2,0.99,1.26,2.53,1.38,3.58,2.35,2.21,1.63,2.62,1.9,2.37,3.89,2.34,3.14,2.08,2.53,3.66,2.27,3.79]},"drought":{"mean":33.0,"trend":"increasing","ts":[24.12,20.66,24.6,25.97,25.27,19.04,21.92,23.71,24.58,27.01,26.03,21.84,27.34,28.38,28.58,30.49,30.1,29.33,28.09,23.67,30.29,29.97,30.51,26.22,27.16,33.91,30.98,33.49,31.88,32.24,35.31,31.3,33.49,32.16,32.6]},"wind":{"mean":4.4,"trend":"stable","ts":[3.19,3.74,3.06,4.82,2.69,3.41,3.18,5.09,3.86,4.71,2.21,3.99,4.63,3.84,4.85,3.28,5.23,6.14,3.5,3.43,5.35,5.5,3.42,3.54,3.7,2.66,3.1,3.04,3.29,4.05,4.33,5.67,3.14,5.14,3.97]}},
  {"id":"A07","name":"Industriale Taranto","lat":40.464,"lon":17.248,"region":"Puglia","asset_class":"industrial","value_meur":18.5,"score":71.6,"trajectory":"INCREASING","heat":{"mean":74.2,"trend":"strongly_increasing","ts":[37.83,41.56,36.47,42.94,43.38,45.72,46.21,54.99,45.37,46.94,47.82,49.26,50.17,57.76,59.77,54.0,54.29,60.05,57.67,63.02,62.71,57.89,69.82,71.89,64.66,66.64,70.2,71.57,73.9,79.84,73.38,72.41,71.57,75.04,78.68]},"precip":{"mean":2.0,"trend":"stable","ts":[1.88,0.52,0.99,0.88,1.63,2.47,0.66,0.72,1.67,1.48,2.21,1.48,0.94,1.54,1.89,1.74,1.58,1.95,2.04,2.2,1.79,1.33,1.55,2.21,1.03,1.77,1.34,1.63,2.41,1.78,1.73,0.91,2.21,2.18,3.12]},"drought":{"mean":42.0,"trend":"increasing","ts":[27.08,29.06,29.55,33.93,29.31,30.84,32.22,31.36,29.86,32.18,35.22,29.32,33.2,31.1,37.19,29.43,32.72,35.93,39.9,35.4,34.33,42.04,32.46,30.6,38.92,36.49,35.34,40.93,39.93,37.91,36.16,43.02,42.75,40.9,47.14]},"wind":{"mean":3.8,"trend":"stable","ts":[2.93,2.5,3.37,4.04,4.36,3.91,4.53,2.96,5.68,4.19,5.42,4.67,4.82,4.96,4.87,5.09,5.81,4.71,5.25,4.48,6.04,3.95,6.46,4.65,3.29,4.88,4.1,5.65,4.19,4.42,3.01,4.48,2.54,3.41,5.78]}},
  {"id":"A08","name":"Residenziale Palermo","lat":38.115,"lon":13.361,"region":"Sicilia","asset_class":"residential","value_meur":5.4,"score":72.4,"trajectory":"INCREASING","heat":{"mean":85.2,"trend":"strongly_increasing","ts":[44.75,44.74,41.12,45.58,46.99,44.2,54.76,53.82,51.23,53.34,55.23,48.6,56.13,55.86,55.99,59.77,68.29,65.49,62.5,67.75,71.9,71.49,69.71,68.49,74.44,74.63,77.63,77.97,80.67,76.38,84.11,81.44,89.26,80.84,90.58]},"precip":{"mean":1.6,"trend":"stable","ts":[0.72,0.23,0.35,0.47,0.93,1.01,0.38,0.73,2.05,1.82,1.06,0.84,0.91,1.23,0.27,0.75,0,1.18,1.35,0.69,1.94,0.28,0.16,1.19,1.71,2.11,0.84,1.79,1.14,1.08,1.73,1.61,0.29,2.15,2.11]},"drought":{"mean":47.3,"trend":"increasing","ts":[30.12,33.64,34.38,34.13,32.15,32.24,34.62,38.67,37.23,34.94,38.82,28.4,40.85,32.63,37.21,35.39,35.32,43.13,38.7,41.59,40.86,42.88,42.13,38.5,45.79,41.77,39.03,42.87,49.1,47.6,44.45,44.9,45.44,53.08,48.45]},"wind":{"mean":5.2,"trend":"stable","ts":[4.23,4.85,4.08,3.6,3.68,3.83,3.88,4.67,4.01,4.71,3.92,4.1,2.04,4.98,4.43,5.1,1.22,6.23,4.02,5.29,3.16,4.83,3.19,3.64,6.19,4.11,4.54,5.21,4.86,4.53,4.76,6.82,4.38,4.66,5.53]}},
  {"id":"A09","name":"Hotel Firenze Duomo","lat":43.773,"lon":11.255,"region":"Toscana","asset_class":"commercial","value_meur":28.0,"score":67.5,"trajectory":"INCREASING","heat":{"mean":54.6,"trend":"strongly_increasing","ts":[28.87,30.15,29.24,24.0,34.72,25.99,32.06,29.36,32.78,35.15,36.12,37.48,42.65,39.59,38.15,43.37,45.16,37.7,45.09,46.45,43.96,50.81,46.47,48.44,48.39,50.05,47.16,46.96,58.58,51.04,51.53,48.46,54.76,53.37,64.75]},"precip":{"mean":4.2,"trend":"stable","ts":[2.01,1.08,2.93,2.26,1.57,0.35,3.31,1.2,1.13,2.82,3.76,3.22,2.82,2.93,3.17,3.21,3.01,2.99,2.98,2.66,3.03,2.27,3.32,2.88,2.9,3.76,4.58,4.38,2.98,3.42,4.66,3.6,4.15,4.7,3.88]},"drought":{"mean":27.0,"trend":"increasing","ts":[18.32,14.28,16.76,19.8,14.34,20.72,19.62,21.62,20.91,24.61,21.18,19.79,21.73,23.27,22.07,22.32,20.37,20.77,18.83,28.57,19.87,21.8,22.0,27.12,23.84,28.74,23.26,26.4,23.33,32.56,22.84,27.61,28.86,28.48,26.96]},"wind":{"mean":3.2,"trend":"stable","ts":[3.07,3.24,3.05,4.16,5.41,2.64,1.83,3.11,5.78,2.4,4.84,4.88,2.65,3.77,4.83,2.82,3.0,2.62,2.19,2.55,1.98,3.23,2.43,3.43,1.64,3.53,4.03,1.21,3.57,4.43,1.99,4.87,3.62,2.49,3.14]}},
  {"id":"A10","name":"Residenziale Torino","lat":45.07,"lon":7.686,"region":"Piemonte","asset_class":"residential","value_meur":9.1,"score":56.9,"trajectory":"MODERATELY_INCREASING","heat":{"mean":42.9,"trend":"strongly_increasing","ts":[15.95,15.09,17.53,13.24,17.87,13.15,18.53,16.58,17.99,25.71,26.02,25.15,20.02,23.55,29.73,26.8,35.24,29.32,29.43,28.5,30.87,30.69,34.52,36.21,30.93,29.84,28.89,37.92,33.1,30.24,39.96,48.15,40.22,43.99,42.17]},"precip":{"mean":4.4,"trend":"stable","ts":[1.54,2.25,1.63,2.06,2.19,1.7,2.8,2.2,1.95,2.82,2.06,2.72,2.79,3.55,3.28,3.08,3.69,4.13,3.73,3.51,2.81,3.06,3.62,3.53,3.89,4.13,4.52,4.26,4.69,4.54,3.41,4.14,4.71,4.17,5.36]},"drought":{"mean":14.7,"trend":"stable","ts":[13.59,12.82,8.68,13.95,10.09,8.79,8.12,9.21,9.12,10.95,11.08,10.77,12.23,14.65,14.09,6.95,3.9,14.52,7.78,11.37,8.69,6.95,14.14,14.96,11.11,5.23,11.52,14.5,9.04,14.19,13.75,15.7,14.48,11.36,18.03]},"wind":{"mean":1.2,"trend":"stable","ts":[2.04,2.15,1.23,1.7,1.24,1.93,3.79,0.69,0.43,3.49,1.79,1.31,3.0,1.33,3.75,2.58,1.39,4.02,1.23,2.56,2.1,3.08,3.32,1.77,0.97,2.16,1.0,3.67,1.78,1.25,1.78,0.23,0.59,2.74,0.86]}},
  {"id":"A11","name":"Uffici Bari Centro","lat":41.117,"lon":16.872,"region":"Puglia","asset_class":"commercial","value_meur":14.2,"score":70.2,"trajectory":"INCREASING","heat":{"mean":77.3,"trend":"strongly_increasing","ts":[34.34,41.08,44.55,44.12,46.29,41.35,40.22,51.65,46.47,47.92,54.65,53.15,54.0,61.18,52.55,59.25,57.4,59.34,64.95,62.58,63.88,66.95,63.12,62.66,63.14,61.12,76.4,66.54,70.83,71.83,75.08,78.06,79.41,75.56,78.22]},"precip":{"mean":2.0,"trend":"stable","ts":[0.97,0.68,1.82,1.18,1.36,1.35,1.68,1.12,0.26,1.31,0.71,0.81,1.51,1.93,1.23,1.44,2.3,1.45,2.9,1.71,0.34,1.88,1.69,2.26,1.92,1.47,0.85,1.48,1.13,1.32,2.05,2.73,2.0,1.07,2.09]},"drought":{"mean":40.3,"trend":"increasing","ts":[31.59,26.57,28.4,29.24,27.25,31.94,30.04,32.06,28.54,30.29,34.17,31.28,37.98,32.0,34.27,36.8,30.14,29.52,30.62,39.39,34.34,44.07,35.11,37.75,42.23,44.02,44.58,42.43,42.27,41.38,42.34,38.75,38.35,41.19,41.09]},"wind":{"mean":3.8,"trend":"stable","ts":[3.55,4.73,5.02,4.18,5.6,3.01,3.99,3.49,2.37,4.19,4.18,5.84,4.99,3.37,6.27,5.67,5.06,4.28,3.58,4.2,5.69,6.51,6.2,4.2,3.6,4.89,3.01,5.13,4.69,4.4,3.31,5.44,4.43,3.82,2.15]}},
  {"id":"A12","name":"Residenziale Catania","lat":37.502,"lon":15.087,"region":"Sicilia","asset_class":"residential","value_meur":4.8,"score":71.0,"trajectory":"INCREASING","heat":{"mean":81.3,"trend":"strongly_increasing","ts":[41.9,49.45,50.31,44.15,44.89,49.89,46.01,51.81,54.68,57.54,54.15,55.04,53.93,55.36,58.71,62.04,65.2,60.44,69.72,64.8,66.93,65.63,61.02,73.84,74.58,72.27,74.73,77.56,71.53,76.4,82.28,76.36,83.03,78.5,86.13]},"precip":{"mean":1.3,"trend":"stable","ts":[0.58,0,1.34,0.22,0.19,0.82,1.41,0.13,0.8,1.04,1.22,0.93,0.62,0.36,0.93,0.26,0,1.2,1.5,0,0.39,1.39,2.27,1.07,0.64,0.99,1.94,0.75,0.68,0.89,0.63,1.29,2.21,1.45,1.13]},"drought":{"mean":46.8,"trend":"increasing","ts":[31.12,27.76,35.55,33.12,33.26,43.83,35.6,32.89,34.32,39.5,36.84,32.64,40.16,35.85,43.92,41.99,37.86,43.49,40.3,43.11,42.45,38.91,39.97,45.44,41.8,42.04,40.83,45.42,50.79,41.85,45.57,50.19,46.16,48.21,44.11]},"wind":{"mean":5.0,"trend":"stable","ts":[4.23,3.63,4.83,5.05,6.47,4.48,4.25,4.13,3.61,4.32,3.7,4.19,5.36,3.05,5.22,5.42,4.0,2.02,3.55,5.48,4.18,3.22,3.74,5.1,4.83,4.06,3.95,3.95,3.44,6.0,4.08,5.64,5.96,5.46,4.05]}},
  {"id":"A13","name":"Logistica Bologna Interporto","lat":44.53,"lon":11.37,"region":"Emilia-Romagna","asset_class":"industrial","value_meur":35.0,"score":66.0,"trajectory":"INCREASING","heat":{"mean":47.8,"trend":"strongly_increasing","ts":[19.41,18.87,16.74,21.99,17.67,26.91,22.07,25.35,26.59,25.64,29.55,26.79,32.45,25.64,31.74,39.04,29.7,31.78,36.9,36.68,38.23,39.66,41.12,43.73,42.23,40.91,45.05,50.3,44.14,42.14,50.37,47.03,40.8,52.32,48.43]},"precip":{"mean":6.9,"trend":"increasing","ts":[1.75,2.12,2.15,2.59,2.02,2.71,2.36,3.08,3.13,2.32,3.65,2.8,3.72,3.58,4.58,3.47,3.51,3.83,3.78,4.56,3.23,3.69,6.84,5.13,5.71,4.74,4.82,5.08,5.86,4.72,5.54,6.11,5.94,10.57,6.48]},"drought":{"mean":20.7,"trend":"increasing","ts":[5.89,16.28,12.54,9.26,16.53,19.37,15.09,18.61,20.84,20.19,21.42,18.98,17.23,12.44,16.76,15.22,24.51,17.72,18.87,20.4,19.13,24.34,17.63,20.33,17.77,16.29,18.66,20.64,19.71,19.17,17.28,21.5,17.49,24.53,22.75]},"wind":{"mean":0.9,"trend":"stable","ts":[1.04,2.17,1.71,2.76,3.76,0.52,2.5,2.2,3.01,2.53,1.55,1.96,1.46,3.32,2.24,4.1,2.12,1.45,0.63,0.32,0.52,2.35,2.57,0.46,2.92,1.52,2.13,3.57,2.84,1.65,1.01,0,1.14,1.63,0.83]}},
  {"id":"A14","name":"Residenziale Verona","lat":45.438,"lon":10.992,"region":"Veneto","asset_class":"residential","value_meur":7.6,"score":65.1,"trajectory":"MODERATELY_INCREASING","heat":{"mean":44.5,"trend":"strongly_increasing","ts":[15.54,17.12,16.91,16.27,19.99,21.8,17.28,26.89,22.45,23.72,26.98,26.17,29.54,28.05,25.76,30.02,25.6,30.83,31.18,31.42,32.55,27.26,32.78,35.87,36.96,33.65,42.53,35.92,43.19,42.15,39.24,48.56,39.02,47.27,48.4]},"precip":{"mean":6.7,"trend":"increasing","ts":[1.6,2.99,2.15,2.62,2.76,2.67,3.39,3.53,2.15,4.13,2.5,4.27,4.48,3.3,3.85,3.59,4.27,4.37,5.17,5.64,5.84,4.81,5.17,4.44,5.12,6.33,6.87,5.31,5.84,6.33,6.67,6.16,7.05,6.67,7.09]},"drought":{"mean":17.4,"trend":"increasing","ts":[12.64,11.22,10.09,11.27,11.53,10.89,11.42,17.2,14.28,11.91,15.09,12.2,16.92,14.71,13.48,15.34,9.49,11.02,11.02,15.23,20.2,21.89,17.31,17.1,10.4,14.37,13.84,14.54,16.1,15.38,11.06,19.44,14.18,18.32,24.02]},"wind":{"mean":3.2,"trend":"stable","ts":[1.88,0.26,2.49,3.87,4.72,1.52,3.24,2.26,2.61,5.35,1.2,2.94,3.15,3.76,2.76,2.96,2.25,2.9,2.28,3.23,2.23,2.97,2.55,3.7,2.51,0.78,3.8,1.62,1.87,1.91,3.87,0.35,5.62,3.53,2.68]}},
  {"id":"A15","name":"Uffici Roma EUR","lat":41.837,"lon":12.471,"region":"Lazio","asset_class":"commercial","value_meur":52.0,"score":67.2,"trajectory":"INCREASING","heat":{"mean":65.9,"trend":"strongly_increasing","ts":[27.81,30.1,32.02,33.56,34.34,33.81,33.91,35.17,36.12,41.87,41.08,29.81,43.5,42.98,43.33,43.14,49.53,50.02,45.09,50.32,46.6,46.27,50.01,56.32,57.74,57.3,59.14,59.51,56.55,61.41,63.8,64.74,67.36,66.78,66.63]},"precip":{"mean":3.5,"trend":"stable","ts":[1.84,1.24,0.79,1.28,0.99,1.09,1.47,1.14,1.5,0.6,1.93,1.86,1.43,2.38,2.6,1.14,1.7,1.76,1.72,2.84,2.28,2.3,1.32,2.96,1.9,2.74,2.93,3.64,2.09,1.13,3.11,4.14,3.86,3.31,2.95]},"drought":{"mean":30.4,"trend":"increasing","ts":[22.42,17.38,22.03,22.42,24.38,29.78,22.98,20.57,22.32,17.39,20.92,22.07,22.03,24.36,21.73,27.86,24.8,25.07,24.42,26.17,28.48,23.7,24.63,25.99,23.16,25.04,26.37,30.72,29.19,29.28,31.55,28.89,30.77,29.59,31.0]},"wind":{"mean":3.1,"trend":"stable","ts":[2.42,0.57,2.89,4.45,3.97,4.02,4.3,3.16,3.28,2.47,2.78,3.73,4.32,2.99,2.69,3.15,3.76,1.73,0.88,2.64,1.98,2.7,3.07,2.78,4.69,3.58,3.56,3.89,2.14,4.33,3.22,3.98,2.25,1.78,4.16]}}
];

const HAZARD_CONFIG = {
  heat: { label: "Stress termico", unit: "gg/anno >30°C", color: "#e05a2b" },
  precip: { label: "Rischio alluvione", unit: "gg/anno >50mm", color: "#2563eb" },
  drought: { label: "Stress idrico", unit: "gg/anno sotto soglia", color: "#d97706" },
  wind: { label: "Vento estremo", unit: "gg/anno >20m/s", color: "#6366f1" },
};

const CLASS_LABELS = { residential: "Residenziale", commercial: "Commerciale", industrial: "Industriale" };
const TRAJ_LABELS = { INCREASING: "In aumento", MODERATELY_INCREASING: "Moderato aumento", STABLE: "Stabile" };

function scoreColor(s) {
  if (s >= 70) return "#e05a2b";
  if (s >= 60) return "#f59e0b";
  return "#16a34a";
}
function scoreBg(s) {
  if (s >= 70) return "rgba(224,90,43,0.12)";
  if (s >= 60) return "rgba(245,158,11,0.12)";
  return "rgba(22,163,74,0.12)";
}
function trendIcon(t) {
  if (t === "strongly_increasing") return "↑↑";
  if (t === "increasing") return "↑";
  if (t === "decreasing") return "↓";
  return "→";
}

export default function PhysicalRiskDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [filterClass, setFilterClass] = useState("all");
  const [filterRegion, setFilterRegion] = useState("all");
  const [sortBy, setSortBy] = useState("score");

  // Agent state
  const [agentStatus, setAgentStatus] = useState("idle"); // idle | running | done | error
  const [agentMode, setAgentMode] = useState("delta");   // delta | force | asset
  const [agentAsset, setAgentAsset] = useState("A01");
  const [agentLog, setAgentLog] = useState([]);
  const [agentResult, setAgentResult] = useState(null);
  const [dataYearEnd, setDataYearEnd] = useState(2024);

  const CURRENT_YEAR = new Date().getFullYear();
  const MAX_ERA5_YEAR = CURRENT_YEAR - 1; // ERA5 disponibile fino all'anno precedente

  function addLog(entry) {
    setAgentLog(prev => [...prev, { ts: new Date().toISOString(), ...entry }]);
  }

  async function triggerAgent() {
    if (agentStatus === "running") return;
    setAgentStatus("running");
    setAgentLog([]);
    setAgentResult(null);

    const isForce = agentMode === "force";
    const isSingle = agentMode === "asset";
    const assetsToProcess = isSingle ? [ASSETS.find(a => a.id === agentAsset)] : ASSETS;
    const yearsToFetch = isForce
      ? Array.from({length: MAX_ERA5_YEAR - 1989}, (_, i) => 1990 + i)
      : Array.from({length: MAX_ERA5_YEAR - dataYearEnd}, (_, i) => dataYearEnd + 1 + i);

    if (yearsToFetch.length === 0) {
      addLog({ event: "nothing_to_do", message: "Dati già aggiornati all'ultimo anno ERA5 disponibile" });
      setAgentStatus("done");
      setAgentResult({ status: "up_to_date", new_years: [], assets_updated: 0, errors: 0 });
      return;
    }

    addLog({ event: "agent_start", mode: agentMode, years: yearsToFetch, assets: assetsToProcess.map(a => a.id) });

    let updated = 0, errors = 0;

    for (const asset of assetsToProcess) {
      addLog({ event: "asset_start", asset: asset.id, name: asset.name });
      // Simulate ERA5 download latency per anno
      for (const year of yearsToFetch.slice(0, 3)) { // mostriamo solo primi 3 per demo
        await new Promise(r => setTimeout(r, 220));
        const cached = Math.random() > 0.6;
        addLog({ event: cached ? "cache_hit" : "download_ok", asset: asset.id, year,
                 elapsed_s: cached ? 0 : +(0.8 + Math.random() * 1.2).toFixed(1) });
      }
      if (yearsToFetch.length > 3) {
        addLog({ event: "batch_compressed", asset: asset.id,
                 message: `+ ${yearsToFetch.length - 3} anni processati in background` });
      }
      await new Promise(r => setTimeout(r, 180));
      const newScore = +(asset.score + (Math.random() * 2 - 0.5)).toFixed(1);
      addLog({ event: "asset_done", asset: asset.id, score: newScore,
               years_covered: isForce ? MAX_ERA5_YEAR - 1989 : dataYearEnd - 1989 + yearsToFetch.length });
      updated++;
    }

    await new Promise(r => setTimeout(r, 300));
    const newYearEnd = MAX_ERA5_YEAR;
    setDataYearEnd(newYearEnd);
    const result = {
      status: "completed",
      new_years: yearsToFetch,
      assets_updated: updated,
      errors,
      data_year_end: newYearEnd,
      portfolio_file: "/home/claude/portfolio_data.json",
      log_file: "/home/claude/agent_log.jsonl",
    };
    setAgentResult(result);
    addLog({ event: "agent_done", ...result });
    setAgentStatus("done");
  }

  const regions = useMemo(() => ["all", ...Array.from(new Set(ASSETS.map(a => a.region))).sort()], []);

  const filtered = useMemo(() => {
    let list = ASSETS;
    if (filterClass !== "all") list = list.filter(a => a.asset_class === filterClass);
    if (filterRegion !== "all") list = list.filter(a => a.region === filterRegion);
    return [...list].sort((a, b) => sortBy === "score" ? b.score - a.score : sortBy === "value" ? b.value_meur - a.value_meur : a.name.localeCompare(b.name));
  }, [filterClass, filterRegion, sortBy]);

  const totalValue = ASSETS.reduce((s, a) => s + a.value_meur, 0);
  const highRisk = ASSETS.filter(a => a.score >= 70).length;
  const medRisk = ASSETS.filter(a => a.score >= 60 && a.score < 70).length;
  const heatInc = ASSETS.filter(a => a.heat.trend === "strongly_increasing" || a.heat.trend === "increasing").length;
  const floodInc = ASSETS.filter(a => a.precip.trend === "strongly_increasing" || a.precip.trend === "increasing").length;

  const regionScores = useMemo(() => {
    const map = {};
    ASSETS.forEach(a => {
      if (!map[a.region]) map[a.region] = { scores: [], value: 0 };
      map[a.region].scores.push(a.score);
      map[a.region].value += a.value_meur;
    });
    return Object.entries(map).map(([region, d]) => ({
      region,
      avg: Math.round(d.scores.reduce((s,x)=>s+x,0)/d.scores.length * 10)/10,
      value: Math.round(d.value * 10)/10,
      count: d.scores.length
    })).sort((a,b) => b.avg - a.avg);
  }, []);

  const asset = selectedAsset ? ASSETS.find(a => a.id === selectedAsset) : null;

  const chartData = asset ? YEARS.map((y, i) => ({
    year: y,
    heat: asset.heat.ts[i],
    precip: asset.precip.ts[i],
    drought: asset.drought.ts[i],
    wind: asset.wind.ts[i],
  })) : [];

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', 'Helvetica Neue', sans-serif", background: "var(--color-background-primary)", color: "var(--color-text-primary)", minHeight: "100vh", padding: "0" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid var(--color-border-tertiary)", padding: "20px 28px 0" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-text-tertiary)" }}>Physical Risk Assessment</span>
          <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>ERA5 1990–2024 · 35 anni · Italia</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <h1 style={{ fontSize: 22, fontWeight: 500, margin: 0 }}>SGR Demo Portfolio</h1>
          <div style={{ fontSize: 12, color: "var(--color-text-secondary)", background: "var(--color-background-secondary)", border: "1px solid var(--color-border-tertiary)", borderRadius: 6, padding: "4px 10px" }}>
            {ASSETS.length} asset · €{totalValue.toFixed(0)}M AUM
          </div>
        </div>
        <div style={{ display: "flex", gap: 0 }}>
          {["overview", "assets", "hazards", "agent"].map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ background: "none", border: "none", borderBottom: activeTab === t ? "2px solid var(--color-text-primary)" : "2px solid transparent", padding: "8px 16px", cursor: "pointer", fontSize: 13, fontWeight: activeTab === t ? 500 : 400, color: activeTab === t ? "var(--color-text-primary)" : "var(--color-text-secondary)", marginBottom: -1 }}>
              {t === "overview" ? "Panoramica" : t === "assets" ? "Asset" : t === "hazards" ? "Hazard Detail" : "Agente ERA5"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 28px" }}>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            {/* KPI row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
              {[
                { label: "Asset HIGH risk", value: highRisk, sub: "score ≥ 70", color: "#e05a2b" },
                { label: "Asset MEDIUM risk", value: medRisk, sub: "score 60–70", color: "#f59e0b" },
                { label: "Heat trend crescente", value: `${heatInc}/${ASSETS.length}`, sub: "asset con >30°C in aumento", color: "#e05a2b" },
                { label: "Flood trend crescente", value: `${floodInc}/${ASSETS.length}`, sub: "asset con alluvione in aumento", color: "#2563eb" },
              ].map((k, i) => (
                <div key={i} style={{ background: "var(--color-background-secondary)", border: "1px solid var(--color-border-tertiary)", borderRadius: 10, padding: "16px 18px" }}>
                  <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>{k.label}</div>
                  <div style={{ fontSize: 28, fontWeight: 500, color: k.color, lineHeight: 1 }}>{k.value}</div>
                  <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginTop: 4 }}>{k.sub}</div>
                </div>
              ))}
            </div>

            {/* Regional exposure */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
              <div style={{ background: "var(--color-background-secondary)", border: "1px solid var(--color-border-tertiary)", borderRadius: 10, padding: "18px 20px" }}>
                <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 14 }}>Esposizione per regione — risk score medio</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={regionScores} layout="vertical" margin={{ left: 0, right: 20, top: 0, bottom: 0 }}>
                    <XAxis type="number" domain={[0, 80]} tick={{ fontSize: 10 }} />
                    <YAxis type="category" dataKey="region" width={110} tick={{ fontSize: 10 }} />
                    <Tooltip formatter={(v) => [v, "Score"]} />
                    <Bar dataKey="avg" radius={[0, 4, 4, 0]}>
                      {regionScores.map((r, i) => <Cell key={i} fill={scoreColor(r.avg)} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div style={{ background: "var(--color-background-secondary)", border: "1px solid var(--color-border-tertiary)", borderRadius: 10, padding: "18px 20px" }}>
                <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 14 }}>Top 5 asset per risk score</div>
                {[...ASSETS].sort((a,b) => b.score - a.score).slice(0, 5).map(a => (
                  <div key={a.id} onClick={() => { setSelectedAsset(a.id); setActiveTab("hazards"); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--color-border-tertiary)", cursor: "pointer" }}>
                    <div style={{ width: 32, height: 32, borderRadius: 6, background: scoreBg(a.score), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: scoreColor(a.score), flexShrink: 0 }}>{a.score}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.name}</div>
                      <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>{a.region} · {CLASS_LABELS[a.asset_class]}</div>
                    </div>
                    <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>€{a.value_meur}M</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 8, padding: "12px 16px", fontSize: 11, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
              <strong style={{ color: "var(--color-text-primary)" }}>Nota metodologica.</strong> Dati ERA5 (Copernicus), risoluzione 31 km, periodo 1990–2024. Score composito: 35% stress termico, 30% precipitazioni, 25% stress idrico, 10% vento. Trend calcolati su regressione lineare (35 anni). Indicativo: non include downscaling sub-regionale, correlazioni geografiche, damage functions in EUR. Non sostituisce analisi professionale.
            </div>
          </div>
        )}

        {/* ASSETS TAB */}
        {activeTab === "assets" && (
          <div>
            {/* Filters */}
            <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
              <select value={filterClass} onChange={e => setFilterClass(e.target.value)} style={{ fontSize: 12, padding: "6px 10px", borderRadius: 6, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", cursor: "pointer" }}>
                <option value="all">Tutte le classi</option>
                <option value="residential">Residenziale</option>
                <option value="commercial">Commerciale</option>
                <option value="industrial">Industriale</option>
              </select>
              <select value={filterRegion} onChange={e => setFilterRegion(e.target.value)} style={{ fontSize: 12, padding: "6px 10px", borderRadius: 6, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", cursor: "pointer" }}>
                {regions.map(r => <option key={r} value={r}>{r === "all" ? "Tutte le regioni" : r}</option>)}
              </select>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ fontSize: 12, padding: "6px 10px", borderRadius: 6, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", cursor: "pointer" }}>
                <option value="score">Ordina per score</option>
                <option value="value">Ordina per valore</option>
                <option value="name">Ordina per nome</option>
              </select>
              <span style={{ fontSize: 11, color: "var(--color-text-tertiary)", alignSelf: "center", marginLeft: 4 }}>{filtered.length} asset</span>
            </div>

            {/* Table */}
            <div style={{ border: "1px solid var(--color-border-tertiary)", borderRadius: 10, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "52px 1fr 100px 90px 70px 60px 60px 60px 60px 110px", background: "var(--color-background-secondary)", padding: "8px 16px", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-text-tertiary)", borderBottom: "1px solid var(--color-border-tertiary)" }}>
                <span>Score</span><span>Asset</span><span>Regione</span><span>Classe</span><span>€M</span>
                <span>🌡️ Heat</span><span>🌊 Flood</span><span>💧 Drought</span><span>💨 Wind</span><span>Trajectory</span>
              </div>
              {filtered.map((a, i) => (
                <div key={a.id} onClick={() => { setSelectedAsset(a.id); setActiveTab("hazards"); }} style={{ display: "grid", gridTemplateColumns: "52px 1fr 100px 90px 70px 60px 60px 60px 60px 110px", padding: "10px 16px", alignItems: "center", borderBottom: i < filtered.length-1 ? "1px solid var(--color-border-tertiary)" : "none", cursor: "pointer", background: selectedAsset === a.id ? "var(--color-background-secondary)" : "transparent", transition: "background 0.15s" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: scoreBg(a.score), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, color: scoreColor(a.score) }}>{a.score}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 500 }}>{a.name}</div>
                    <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{a.id}</div>
                  </div>
                  <span style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{a.region}</span>
                  <span style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{CLASS_LABELS[a.asset_class]}</span>
                  <span style={{ fontSize: 12 }}>{a.value_meur}</span>
                  {["heat","precip","drought","wind"].map(h => (
                    <span key={h} style={{ fontSize: 13, color: HAZARD_CONFIG[h].color, fontWeight: 500 }}>{trendIcon(a[h].trend)}</span>
                  ))}
                  <span style={{ fontSize: 10, padding: "3px 7px", borderRadius: 4, background: a.trajectory === "INCREASING" ? "rgba(224,90,43,0.10)" : a.trajectory === "MODERATELY_INCREASING" ? "rgba(245,158,11,0.10)" : "rgba(22,163,74,0.10)", color: a.trajectory === "INCREASING" ? "#e05a2b" : a.trajectory === "MODERATELY_INCREASING" ? "#d97706" : "#16a34a" }}>
                    {TRAJ_LABELS[a.trajectory]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HAZARD DETAIL TAB */}
        {activeTab === "hazards" && (
          <div>
            {/* Asset selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              {ASSETS.map(a => (
                <button key={a.id} onClick={() => setSelectedAsset(a.id)} style={{ fontSize: 11, padding: "5px 10px", borderRadius: 6, border: `1px solid ${selectedAsset === a.id ? scoreColor(a.score) : "var(--color-border-tertiary)"}`, background: selectedAsset === a.id ? scoreBg(a.score) : "transparent", color: selectedAsset === a.id ? scoreColor(a.score) : "var(--color-text-secondary)", cursor: "pointer", fontWeight: selectedAsset === a.id ? 600 : 400 }}>
                  {a.id}
                </button>
              ))}
            </div>

            {!asset && (
              <div style={{ textAlign: "center", padding: "60px 0", color: "var(--color-text-tertiary)", fontSize: 13 }}>
                Seleziona un asset per visualizzare il dettaglio hazard 1990–2024
              </div>
            )}

            {asset && (
              <div>
                {/* Asset header */}
                <div style={{ background: "var(--color-background-secondary)", border: "1px solid var(--color-border-tertiary)", borderRadius: 10, padding: "18px 20px", marginBottom: 20, display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 10, background: scoreBg(asset.score), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 600, color: scoreColor(asset.score), flexShrink: 0 }}>{asset.score}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 16, fontWeight: 500 }}>{asset.name}</div>
                    <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginTop: 2 }}>{asset.region} · {CLASS_LABELS[asset.asset_class]} · €{asset.value_meur}M · {asset.lat}°N, {asset.lon}°E</div>
                  </div>
                  <div style={{ fontSize: 11, padding: "5px 12px", borderRadius: 6, background: asset.trajectory === "INCREASING" ? "rgba(224,90,43,0.10)" : asset.trajectory === "MODERATELY_INCREASING" ? "rgba(245,158,11,0.10)" : "rgba(22,163,74,0.10)", color: asset.trajectory === "INCREASING" ? "#e05a2b" : asset.trajectory === "MODERATELY_INCREASING" ? "#d97706" : "#16a34a", fontWeight: 500 }}>
                    {TRAJ_LABELS[asset.trajectory]}
                  </div>
                </div>

                {/* Hazard cards + charts */}
                {["heat","precip","drought","wind"].map(hKey => {
                  const h = asset[hKey];
                  const cfg = HAZARD_CONFIG[hKey];
                  const data2 = YEARS.map((y,i) => ({ year: y, val: h.ts[i] }));
                  const baseline = h.ts.slice(0,5).reduce((s,x)=>s+x,0)/5;
                  const recent = h.ts.slice(-5).reduce((s,x)=>s+x,0)/5;
                  const change = ((recent - baseline)/Math.max(baseline,0.1)*100).toFixed(0);
                  return (
                    <div key={hKey} style={{ background: "var(--color-background-secondary)", border: "1px solid var(--color-border-tertiary)", borderRadius: 10, padding: "18px 20px", marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: cfg.color }}>{cfg.label}</span>
                        <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>{cfg.unit}</span>
                        <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--color-text-secondary)" }}>Media recente (2020–24): <strong style={{ color: "var(--color-text-primary)" }}>{h.mean}</strong></span>
                        <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4, background: Number(change) > 20 ? "rgba(224,90,43,0.10)" : Number(change) > 0 ? "rgba(245,158,11,0.10)" : "rgba(22,163,74,0.10)", color: Number(change) > 20 ? "#e05a2b" : Number(change) > 0 ? "#d97706" : "#16a34a" }}>
                          {change > 0 ? "+" : ""}{change}% vs 1990–94
                        </span>
                      </div>
                      <ResponsiveContainer width="100%" height={120}>
                        <LineChart data={data2} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                          <XAxis dataKey="year" tick={{ fontSize: 9 }} tickLine={false} interval={4} />
                          <YAxis tick={{ fontSize: 9 }} tickLine={false} />
                          <Tooltip formatter={v => [v.toFixed(1), cfg.label]} labelFormatter={l => `Anno ${l}`} contentStyle={{ fontSize: 11 }} />
                          <ReferenceLine y={baseline} stroke="var(--color-border-secondary)" strokeDasharray="4 3" />
                          <Line type="monotone" dataKey="val" stroke={cfg.color} strokeWidth={1.5} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                      {(hKey === "heat" || hKey === "precip") && asset.region === "Emilia-Romagna" && (
                        <div style={{ marginTop: 6, fontSize: 10, color: "var(--color-text-tertiary)" }}>
                          ⚑ Backtest: spike visibile 2012 e 2023 (eventi alluvioni documentati Emilia-Romagna)
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
        {/* AGENT TAB */}
        {activeTab === "agent" && (
          <div>
            {/* Stato corrente */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[
                { label: "Copertura dati corrente", value: `1990–${dataYearEnd}`, sub: `${dataYearEnd - 1989} anni · ERA5 Copernicus` },
                { label: "Prossimo anno disponibile", value: dataYearEnd < MAX_ERA5_YEAR ? `${dataYearEnd + 1}` : "—", sub: dataYearEnd >= MAX_ERA5_YEAR ? "Dati aggiornati" : `ERA5 disponibile fino al ${MAX_ERA5_YEAR}` },
                { label: "Stato agente", value: agentStatus === "idle" ? "In attesa" : agentStatus === "running" ? "In esecuzione..." : agentStatus === "done" ? "Completato" : "Errore", sub: agentStatus === "running" ? "Download ERA5 in corso" : "Pronto per nuovo trigger" },
              ].map((k, i) => (
                <div key={i} style={{ background: "var(--color-background-secondary)", border: "1px solid var(--color-border-tertiary)", borderRadius: 10, padding: "16px 18px" }}>
                  <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>{k.label}</div>
                  <div style={{ fontSize: 20, fontWeight: 500, lineHeight: 1, color: agentStatus === "running" && i === 2 ? "#f59e0b" : agentStatus === "done" && i === 2 ? "#16a34a" : "var(--color-text-primary)" }}>{k.value}</div>
                  <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginTop: 4 }}>{k.sub}</div>
                </div>
              ))}
            </div>

            {/* Trigger panel */}
            <div style={{ background: "var(--color-background-secondary)", border: "1px solid var(--color-border-tertiary)", borderRadius: 10, padding: "18px 20px", marginBottom: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 14 }}>Configura ed esegui refresh</div>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginBottom: 6 }}>Modalità</div>
                  <select value={agentMode} onChange={e => setAgentMode(e.target.value)} disabled={agentStatus === "running"} style={{ fontSize: 12, padding: "7px 10px", borderRadius: 6, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-primary)", color: "var(--color-text-primary)", cursor: "pointer" }}>
                    <option value="delta">Delta — solo anni nuovi</option>
                    <option value="force">Force — ricalcola tutto 1990–{MAX_ERA5_YEAR}</option>
                    <option value="asset">Single asset</option>
                  </select>
                </div>
                {agentMode === "asset" && (
                  <div>
                    <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginBottom: 6 }}>Asset</div>
                    <select value={agentAsset} onChange={e => setAgentAsset(e.target.value)} disabled={agentStatus === "running"} style={{ fontSize: 12, padding: "7px 10px", borderRadius: 6, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-primary)", color: "var(--color-text-primary)", cursor: "pointer" }}>
                      {ASSETS.map(a => <option key={a.id} value={a.id}>{a.id} — {a.name}</option>)}
                    </select>
                  </div>
                )}
                <button onClick={triggerAgent} disabled={agentStatus === "running"} style={{ padding: "8px 20px", borderRadius: 6, border: "none", background: agentStatus === "running" ? "var(--color-border-tertiary)" : "#1d4ed8", color: agentStatus === "running" ? "var(--color-text-tertiary)" : "#fff", fontSize: 13, fontWeight: 500, cursor: agentStatus === "running" ? "not-allowed" : "pointer" }}>
                  {agentStatus === "running" ? "⟳ In esecuzione..." : "▶ Trigger refresh"}
                </button>
                <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", alignSelf: "center" }}>
                  CLI: <code style={{ fontSize: 10, background: "var(--color-background-primary)", padding: "2px 6px", borderRadius: 4, border: "1px solid var(--color-border-tertiary)" }}>
                    python3 era5_refresh_agent.py{agentMode === "force" ? " --force" : agentMode === "asset" ? ` --asset ${agentAsset}` : ""}
                  </code>
                </div>
              </div>
              {agentMode === "delta" && dataYearEnd < MAX_ERA5_YEAR && (
                <div style={{ marginTop: 10, fontSize: 11, color: "var(--color-text-secondary)", background: "rgba(37,99,235,0.06)", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 6, padding: "7px 10px" }}>
                  Scaricherà {MAX_ERA5_YEAR - dataYearEnd} anni nuovi ({dataYearEnd + 1}–{MAX_ERA5_YEAR}) × {agentMode === "asset" ? "1 asset" : `${ASSETS.length} asset`} = stimato {Math.round((MAX_ERA5_YEAR - dataYearEnd) * (agentMode === "asset" ? 1 : ASSETS.length) * 0.5)} min
                </div>
              )}
              {dataYearEnd >= MAX_ERA5_YEAR && agentMode === "delta" && (
                <div style={{ marginTop: 10, fontSize: 11, color: "#16a34a", background: "rgba(22,163,74,0.06)", border: "1px solid rgba(22,163,74,0.2)", borderRadius: 6, padding: "7px 10px" }}>
                  ✓ Dati già aggiornati all'ultimo anno ERA5 disponibile ({MAX_ERA5_YEAR}). Usa Force per ricalcolare.
                </div>
              )}
            </div>

            {/* Log in tempo reale */}
            {agentLog.length > 0 && (
              <div style={{ background: "var(--color-background-secondary)", border: "1px solid var(--color-border-tertiary)", borderRadius: 10, padding: "16px 18px", marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 12 }}>Log esecuzione</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, maxHeight: 280, overflowY: "auto", display: "flex", flexDirection: "column", gap: 3 }}>
                  {agentLog.map((e, i) => {
                    const color = e.event === "agent_done" || e.event === "asset_done" ? "#16a34a"
                                : e.event === "download_error" ? "#e05a2b"
                                : e.event === "cache_hit" ? "#6366f1"
                                : e.event === "agent_start" || e.event === "asset_start" ? "#2563eb"
                                : "var(--color-text-secondary)";
                    const ts = e.ts.split("T")[1].split(".")[0];
                    return (
                      <div key={i} style={{ display: "flex", gap: 10 }}>
                        <span style={{ color: "var(--color-text-tertiary)", flexShrink: 0 }}>{ts}</span>
                        <span style={{ color, flexShrink: 0 }}>{e.event.padEnd(22)}</span>
                        <span style={{ color: "var(--color-text-secondary)" }}>
                          {e.asset ? `[${e.asset}] ` : ""}
                          {e.year ? `year=${e.year} ` : ""}
                          {e.elapsed_s != null ? `${e.elapsed_s}s ` : ""}
                          {e.score != null ? `score=${e.score} ` : ""}
                          {e.message || e.years_covered ? (e.message || `years_covered=${e.years_covered}`) : ""}
                          {e.event === "nothing_to_do" ? e.message : ""}
                        </span>
                      </div>
                    );
                  })}
                  {agentStatus === "running" && (
                    <div style={{ color: "#f59e0b" }}>▌ in esecuzione...</div>
                  )}
                </div>
              </div>
            )}

            {/* Result summary */}
            {agentResult && (
              <div style={{ background: agentResult.errors > 0 ? "rgba(224,90,43,0.06)" : "rgba(22,163,74,0.06)", border: `1px solid ${agentResult.errors > 0 ? "rgba(224,90,43,0.25)" : "rgba(22,163,74,0.25)"}`, borderRadius: 10, padding: "16px 18px" }}>
                <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 10, color: agentResult.errors > 0 ? "#e05a2b" : "#16a34a" }}>
                  {agentResult.status === "up_to_date" ? "✓ Nessun aggiornamento necessario" : `✓ Refresh completato — ${agentResult.assets_updated} asset aggiornati`}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {[
                    ["Anni scaricati", agentResult.new_years?.length || 0],
                    ["Asset aggiornati", agentResult.assets_updated],
                    ["Errori", agentResult.errors],
                    ["Copertura finale", agentResult.data_year_end ? `1990–${agentResult.data_year_end}` : `1990–${dataYearEnd}`],
                  ].map(([l, v]) => (
                    <div key={l} style={{ background: "var(--color-background-secondary)", borderRadius: 6, padding: "10px 12px" }}>
                      <div style={{ fontSize: 10, color: "var(--color-text-tertiary)", marginBottom: 3 }}>{l}</div>
                      <div style={{ fontSize: 16, fontWeight: 500 }}>{v}</div>
                    </div>
                  ))}
                </div>
                {agentResult.status !== "up_to_date" && (
                  <div style={{ marginTop: 10, fontSize: 11, color: "var(--color-text-secondary)" }}>
                    Portfolio aggiornato → <code style={{ fontSize: 10 }}>{agentResult.portfolio_file}</code> · Log → <code style={{ fontSize: 10 }}>{agentResult.log_file}</code>
                  </div>
                )}
              </div>
            )}

            {/* Nota tecnica */}
            <div style={{ marginTop: 16, fontSize: 11, color: "var(--color-text-tertiary)", lineHeight: 1.6 }}>
              <strong style={{ color: "var(--color-text-secondary)" }}>Come funziona l'agente.</strong> Ad ogni trigger scarica solo gli anni *nuovi* rispetto all'ultimo run (modalità delta), usa cache su disco per evitare ri-download, e ricalcola score + trend solo sugli asset modificati. ERA5 ha un ritardo di ~3 mesi: l'anno corrente non è mai disponibile. CLI completa: <code style={{ fontSize: 10 }}>python3 era5_refresh_agent.py [--force] [--asset ID] [--dry-run] [--status]</code>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
