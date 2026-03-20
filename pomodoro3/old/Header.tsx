import { View, StyleSheet, TouchableOpacity, Text } from "react-native";

const opciones=["Pomodoro","Descanso Corto","Descanso Largo"];

interface Props {
    setTime: React.Dispatch<React.SetStateAction<number>>;
    currentTime: number;
    setCurrentTime: React.Dispatch<React.SetStateAction<number>>;
    setIsWorking: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header=({setTime, currentTime, setCurrentTime, setIsWorking}: Props) => {

    function handlePress (index:number):void{

        // if(index===opciones.length){
        //     setCurrentTime(index);

        // }
        // else{
        //     const newTime = (index=== 0 ? 25 : (index=== 1 ? 5: 15));

        //     setCurrentTime(index);
 
        //     setTime(newTime*60);
        // }

        const newTime = (index=== 0 ? 0.25 : (index=== 1 ? 0.05: 0.15));

            setCurrentTime(index);

            setTime(newTime*60);

            setIsWorking(index === 0);


    }

    return (
        <View style={styles.container}>
            <View style={styles.containerBotones}>
                {
                    opciones.map((item,index)=>(
                        <TouchableOpacity 
                            key={index}
                            onPress={() => handlePress(index)}
                            // style={[
                            //     styles.itemStyle,
                            //     currentTime !== index && {borderColor: "transparent"}
                            // ]}
                            style={[
                            styles.itemStyle,
                            currentTime === index && { 
                                backgroundColor: 'rgba(255,255,255,0.3)',
                                borderColor: "white",
                                borderWidth: 3
                            },
                            currentTime !== index && { 
                                borderColor: "transparent",
                                borderWidth: 3
                            }
                        ]}
                        >

                            <Text style={{fontWeight: "bold",fontSize:12,textAlign:'center'}}>{item}</Text>
                        </TouchableOpacity>


                    ))
                }
            </View>
        </View>

    );


}

// const styles = StyleSheet.create({
//   container: {
    
//     flexDirection:"column",
//     alignItems: "center",
//     marginTop: 10,
//     marginVertical: 20,
//   },

//   containerBotones: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     width:"100%",
//   },

//   itemStyle:{
//     borderWidth:3,
//     padding:5,
//     flex:1,
//     marginHorizontal:5,
//     borderRadius:15,
//     alignItems:"center",
//     borderColor:"white",
//   }
// });

const styles = StyleSheet.create({
    container: {
        flexDirection: "column",
        alignItems: "center",
        marginVertical: 20,
        //width: '100%',
    },
    containerBotones: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        paddingHorizontal: 10,
    },
    itemStyle: {
        paddingVertical: 8,
        paddingHorizontal: 5,
        flex: 1,
        marginHorizontal: 5,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: 'center',
    }
});