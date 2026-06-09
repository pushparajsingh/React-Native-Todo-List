/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [list, setList] = useState([
    { id: '1', name: 'Item 1' }, 
    { id: '2', name: 'Item 2' }, 
    { id: '3', name: 'Item 3' }
  ]);
  const [name, setName] = useState('');
  
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  const [editName, setEditName] = useState('');

  const addTodoItem = () => {
    if (name.trim()) {
      const newId = Date.now().toString();
      setList([...list, { id: newId, name: name }]);
      setName('');
    }
  };

  const deleteTodoItem = (id) => {
    const updatedList = list.filter((item) => item.id !== id);
    setList(updatedList);
  };

  const editTodoItem = (id) => {
    const itemToEdit = list.find(item => item.id === id);
    if (itemToEdit) {
      setEditingItemId(id);
      setEditName(itemToEdit.name);
      setIsEditModalVisible(true);
    }
  };

  const saveEditTodo = () => {
    if (editName.trim()) {
      setList(list.map(item => item.id === editingItemId ? { ...item, name: editName } : item));
      setIsEditModalVisible(false);
      setEditingItemId(null);
      setEditName('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Modal
        visible={isEditModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Todo</Text>
            <TextInput
              style={styles.modalInput}
              value={editName}
              onChangeText={setEditName}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity activeOpacity={0.8} style={[styles.modalBtn, styles.cancelBtn]} onPress={() => setIsEditModalVisible(false)}>
                <Text style={styles.addTodoBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.8} style={[styles.modalBtn, styles.saveBtn]} onPress={saveEditTodo}>
                <Text style={styles.addTodoBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <View style={styles.header}>
        <Text style={styles.titleText}>Todo List</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.inputContainer}>
        <TextInput
          placeholder="Add Todo"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <TouchableOpacity activeOpacity={0.8} style={styles.addTodoBtn} onPress={addTodoItem}>
          <Text style={styles.addTodoBtnText}>Add</Text>
        </TouchableOpacity>
        </View>
        <View style={styles.list}>
          {list.map((item) => <View style={styles.listitem} key={item.id}>
            <Text style={styles.listText}>{item.name}</Text>
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionBtn}><Icon name="edit" size={24} color="#000" onPress={() => editTodoItem(item.id)} /></TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}><Icon name="delete" size={24} color="red" onPress={() => deleteTodoItem(item.id)} /></TouchableOpacity>
            </View>
          </View>)}
         
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    backgroundColor: 'yellow',
    paddingVertical: 20,
  },
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  body: {
    backgroundColor: 'green',
    paddingVertical: 20,
    flex:1,
    paddingHorizontal:20
  },
  bodyText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  input: {
    borderWidth: 2,
    borderColor: 'yellow',
    padding: 10,
    borderRadius: 10,
    fontSize: 18,
    backgroundColor:'white',
    flex:1
  },
  list: {
    marginTop:20
  },
  listText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    flex: 1,
    marginRight: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    gap:20
  },
  addTodoBtn: {
    backgroundColor: 'yellow',
    borderRadius: 10,
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addTodoBtnText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  listitem: {
    backgroundColor: 'yellow',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtn: {
    marginLeft: 15,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#000',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000',
    textAlign: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  modalInput: {
    borderWidth: 2,
    borderColor: '#000',
    padding: 12,
    borderRadius: 10,
    fontSize: 18,
    backgroundColor: 'white',
    marginBottom: 20,
  },
  modalBtn: {
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    borderWidth: 2,
    borderColor: '#000',
  },
  cancelBtn: {
    backgroundColor: '#ccc',
  },
  saveBtn: {
    backgroundColor: 'yellow',
  }
});

export default App;
