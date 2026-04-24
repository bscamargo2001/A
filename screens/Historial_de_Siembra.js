import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native'; 

const Historial_de_Siembra = () => {

  const navigation = useNavigation(); 

  const [filtro, setFiltro] = useState('dia');
  const [fecha, setFecha] = useState('22/04/2026');

  const datos = [];

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        {/* BOTÓN VOLVER FUNCIONAL */}
        <TouchableOpacity
          style={styles.botonVolver}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={22} color="#000" />
          <Text style={styles.textoVolver}>Volver</Text>
        </TouchableOpacity>

        <View style={styles.headerTitulo}>
          <View style={styles.iconoHeader}>
            <Icon name="bar-chart" size={20} color="#fff" />
          </View>
          <View>
            <Text style={styles.titulo}>Historial de Plantaciones</Text>
            <Text style={styles.subtitulo}>Registro de semillas plantadas</Text>
          </View>
        </View>

      </View>

      {/* FILTROS */}
      <View style={styles.filtros}>
        {['dia', 'mes', 'anio'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.botonFiltro,
              filtro === item && styles.activo
            ]}
            onPress={() => setFiltro(item)}
          >
            <Text style={filtro === item && styles.textoActivo}>
              {item === 'dia' ? 'Por Día' : item === 'mes' ? 'Por Mes' : 'Por Año'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* INPUT FECHA */}
      <Text style={styles.label}>
        {filtro === 'dia' ? 'Seleccionar Día' :
         filtro === 'mes' ? 'Seleccionar Mes' : 'Seleccionar Año'}
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={fecha}
          onChangeText={setFecha}
        />
        <Icon name="calendar-today" size={20} color="#777" />
      </View>

      {/* TARJETA */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Total del Día</Text>
        <Text style={styles.numero}>0</Text>
        <Text style={styles.cardSub}>Semillas plantadas</Text>
      </View>

      {/* DETALLE */}
      <View style={styles.detalle}>
        <Text style={styles.detalleTitulo}>Detalle de Plantaciones</Text>
        <Text style={styles.fechaDetalle}>martes, 21 de abril de 2026</Text>

        {datos.length === 0 ? (
          <View style={styles.vacio}>
            <Icon name="event-busy" size={50} color="#bbb" />
            <Text style={styles.textoVacio}>
              No hay registros para este {filtro === 'dia' ? 'día' : filtro === 'mes' ? 'mes' : 'año'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={datos}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text>{item.nombre}</Text>
              </View>
            )}
          />
        )}
      </View>

    </View>
  );
};

export default Historial_de_Siembra;

/* ================== ESTILOS ================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dff5e1',
    padding: 15
  },

  header: {
    marginBottom: 15
  },

  botonVolver: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },

  textoVolver: {
    marginLeft: 5,
    fontSize: 14
  },

  headerTitulo: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  iconoHeader: {
    backgroundColor: '#2ecc71',
    padding: 10,
    borderRadius: 10,
    marginRight: 10
  },

  titulo: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  subtitulo: {
    fontSize: 12,
    color: '#666'
  },

  filtros: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  },

  botonFiltro: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 20,
    width: '30%',
    alignItems: 'center'
  },

  activo: {
    backgroundColor: '#cdeccd'
  },

  textoActivo: {
    fontWeight: 'bold'
  },

  label: {
    marginBottom: 5,
    fontSize: 13
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15
  },

  input: {
    flex: 1,
    padding: 10
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20
  },

  cardTitulo: {
    fontWeight: 'bold',
    fontSize: 14
  },

  numero: {
    fontSize: 40,
    color: 'green',
    marginVertical: 10
  },

  cardSub: {
    color: '#555'
  },

  detalle: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    flex: 1
  },

  detalleTitulo: {
    fontWeight: 'bold',
    fontSize: 14
  },

  fechaDetalle: {
    color: '#666',
    marginBottom: 20
  },

  vacio: {
    alignItems: 'center',
    marginTop: 40
  },

  textoVacio: {
    marginTop: 10,
    color: '#777'
  },

  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  }
});