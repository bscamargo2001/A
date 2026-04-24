import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

// ✅ IMPORTAR MAPA 3D
import Mapa3D from './Mapa3D';

const Control_de_Siembra = () => {

  const navigation = useNavigation();

  const [posicion, setPosicion] = useState({ x: 0, y: 0 });
  const [estado, setEstado] = useState('Inactivo');
  const [semillas, setSemillas] = useState(0);
  const [historialSiembra, setHistorialSiembra] = useState([]);

  /* ===== FUNCIONES ===== */

  const mover = (direccion) => {
    let { x, y } = posicion;

    switch (direccion) {
      case 'up': y = Math.max(y - 1, 0); break;
      case 'down': y = Math.min(y + 1, 9); break;
      case 'left': x = Math.max(x - 1, 0); break;
      case 'right': x = Math.min(x + 1, 9); break;
    }

    setPosicion({ x, y });
    setEstado('Activo');
  };

  const plantar = () => {
    setSemillas(prev => prev + 1);
    setEstado('Plantando');

    setHistorialSiembra(prev => [...prev, { ...posicion }]);
  };

  const reiniciar = () => {
    setPosicion({ x: 0, y: 0 });
    setSemillas(0);
    setHistorialSiembra([]);
    setEstado('Inactivo');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ===== HEADER ===== */}
        <View style={styles.header}>

          <View style={styles.headerLeft}>
            <View style={styles.logo}>
              <Icon name="eco" size={20} color="#fff" />
            </View>
            <View>
              <Text style={styles.titulo}>Sistema de Plantación de Maíz</Text>
              <Text style={styles.subtitulo}>Control del Carrito</Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.botonHeader}
              onPress={() => navigation.navigate('Historial_de_Siembra')}
            >
              <Icon name="history" size={18} />
              <Text style={styles.textoHeader}>Historial</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botonSalir}
              onPress={() => navigation.replace('Iniciar_Sesion')}
            >
              <Icon name="logout" size={18} color="#fff" />
              <Text style={styles.textoSalir}>Salir</Text>
            </TouchableOpacity>
          </View>

        </View>

        {/* ===== MAPA 3D ===== */}
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Mapa 3D del Invernadero</Text>

          {/* 🔥 CONTENEDOR CORREGIDO */}
          <View style={{ height: 250, marginTop: 10 }}>
         <Mapa3D posicion={posicion} semillas={historialSiembra} />
          </View>

          <View style={{ marginTop: 10 }}>
            <Text>Posición: ({posicion.x}, {posicion.y})</Text>
            <Text>Semillas: {semillas}</Text>
            <Text>Estado: {estado}</Text>
          </View>
        </View>

        {/* ===== CONTENIDO EN FILA ===== */}
        <View style={styles.row}>

          {/* ===== CONTROL ===== */}
          <View style={styles.controlCard}>

            <Text style={styles.cardTitulo}>Control del Carrito</Text>

            <Text style={{ marginTop: 10 }}>
              Estado: <Text style={styles.estado}>{estado}</Text>
            </Text>

            <View style={styles.posicionBox}>
              <View style={styles.posItem}>
                <Text>Eje X</Text>
                <Text style={styles.valor}>{posicion.x}</Text>
              </View>
              <View style={styles.posItem}>
                <Text>Eje Y</Text>
                <Text style={styles.valor}>{posicion.y}</Text>
              </View>
            </View>

            <View style={styles.controles}>

              <TouchableOpacity onPress={() => mover('up')} style={styles.boton}>
                <Icon name="keyboard-arrow-up" size={30} />
              </TouchableOpacity>

              <View style={styles.fila}>
                <TouchableOpacity onPress={() => mover('left')} style={styles.boton}>
                  <Icon name="keyboard-arrow-left" size={30} />
                </TouchableOpacity>

                <TouchableOpacity onPress={plantar} style={styles.botonCentro}>
                  <Icon name="eco" size={24} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => mover('right')} style={styles.boton}>
                  <Icon name="keyboard-arrow-right" size={30} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={() => mover('down')} style={styles.boton}>
                <Icon name="keyboard-arrow-down" size={30} />
              </TouchableOpacity>

            </View>

            <TouchableOpacity style={styles.reset} onPress={reiniciar}>
              <Icon name="refresh" size={18} />
              <Text style={{ marginLeft: 5 }}>Reiniciar</Text>
            </TouchableOpacity>

          </View>

          {/* ===== PANEL DERECHO ===== */}
          <View style={styles.rightPanel}>

            <View style={styles.infoCard}>
              <Text>Semillas</Text>
              <Text style={styles.numero}>{semillas}</Text>
            </View>

            <View style={styles.infoCard}>
              <Text>Batería</Text>
              <View style={styles.barra}>
                <View style={[styles.progreso, { width: '85%' }]} />
              </View>
              <Text>85%</Text>
            </View>

            <View style={styles.infoCard}>
              <Text>Humedad</Text>
              <View style={styles.barra}>
                <View style={[styles.progreso, { width: '65%' }]} />
              </View>
              <Text>65%</Text>
            </View>

            <View style={styles.infoCard}>
              <Text>Temperatura</Text>
              <Text style={styles.temp}>24°C</Text>
            </View>

          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default Control_de_Siembra;

/* ===== ESTILOS ===== */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#dff5e1'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  headerRight: {
    flexDirection: 'row'
  },

  logo: {
    backgroundColor: '#2ecc71',
    padding: 10,
    borderRadius: 10,
    marginRight: 10
  },

  titulo: {
    fontWeight: 'bold'
  },

  subtitulo: {
    fontSize: 12,
    color: '#666'
  },

  botonHeader: {
    flexDirection: 'row',
    backgroundColor: '#eee',
    padding: 8,
    borderRadius: 10,
    marginRight: 10
  },

  botonSalir: {
    flexDirection: 'row',
    backgroundColor: '#e74c3c',
    padding: 8,
    borderRadius: 10
  },

  textoHeader: {
    marginLeft: 5
  },

  textoSalir: {
    marginLeft: 5,
    color: '#fff'
  },

  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 15
  },

  cardTitulo: {
    fontWeight: 'bold'
  },

  row: {
    flexDirection: 'row'
  },

  controlCard: {
    flex: 2,
    backgroundColor: '#fff',
    marginLeft: 15,
    padding: 15,
    borderRadius: 15
  },

  rightPanel: {
    flex: 1,
    marginRight: 15
  },

  estado: {
    backgroundColor: '#eee',
    padding: 5,
    borderRadius: 5,
    textAlign: 'center'
  },

  posicionBox: {
    flexDirection: 'row',
    marginTop: 10
  },

  posItem: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 10,
    marginRight: 5
  },

  valor: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  controles: {
    alignItems: 'center',
    marginTop: 15
  },

  fila: {
    flexDirection: 'row'
  },

  boton: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 10,
    margin: 5
  },

  botonCentro: {
    backgroundColor: '#27ae60',
    padding: 15,
    borderRadius: 10,
    margin: 5
  },

  reset: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 10
  },

  infoCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    elevation: 3
  },

  numero: {
    fontSize: 28,
    color: '#27ae60',
    fontWeight: 'bold'
  },

  barra: {
    height: 8,
    backgroundColor: '#ddd',
    borderRadius: 10,
    marginVertical: 5
  },

  progreso: {
    height: 8,
    backgroundColor: '#27ae60',
    borderRadius: 10
  },

  temp: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#e67e22'
  }

});