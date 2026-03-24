import { useState } from 'react';
import { StatusBar, Text, View, Button, Modal, TouchableOpacity } from 'react-native';
import { styles } from './src/style/style';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>O que sobra para o beta?</Text>
      
      <Button 
        title="Saiba aqui para saber!" 
        onPress={() => setModalVisible(true)} 
      />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🤨 E aí, Betinha...</Text>
            
            <Text style={styles.modalText}>
              O que sobra pro beta?{'\n\n'}
              <Text style={styles.brutal}>NÃO SOBROU NADA!</Text>{'\n\n'}
              Brutal.{'\n'}
              Acabou pro beta.{'\n'}
              Fodeu.
            </Text>

            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Fechar (e chorar em silêncio)</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <StatusBar style="auto" />
    </View>
  );
}