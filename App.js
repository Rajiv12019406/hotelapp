

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View ,Text ,Button} from 'react-native';
import UserData from './components/UserData'
import { useState } from 'react';

import exStyle from './style'

function App() {
   
  const [name, setName] = useState('Rajiv');
  const age = 20;

  const changeName = () => {
    setName('Anand');
  };

  let data = 'abc';

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 30 }}>
        {name} {age >= 18 ? 'eligible for Vote' : 'under Age'}
      </Text>
      
      <UserData/>

     
      <View style={styles.buttonWrapper}>
        <Button title="Press Here" onPress={changeName} />
      </View>
       <User info={data} />
       <Text style={exStyle.text}>
        this is external style
       </Text>
     
    </View>
  );
}

const User = ({ info }) => {
  return (
    <View>
      <Text style={{fontSize:30}}>Received prop {info}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonWrapper: {
    backgroundColor: '#DDDDDD',
    borderRadius: 24,
    overflow: 'hidden', 
  },
});

export default App;
