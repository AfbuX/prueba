import { View, Text, StyleSheet } from "react-native";

interface Props{
    time: number;
}

export const Timer = ({time}: Props) =>{

    const FormatoTiempo = 
    `${
        Math.floor(time  /60).toString()
        .padStart(2,'0')}:${
            (time % 60).toString()
            .padStart(2,'0')
    }`;

    return(

        <View style={styles.container}>
            <Text style={styles.time}>
                {FormatoTiempo}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
  container: {
    
    backgroundColor: '#a2b6ad',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 50,
    marginBottom: 20,
  },
  time: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#0d002c',
    textAlign: 'center',
  }
});