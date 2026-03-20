import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { useFonts } from 'expo-font';
import { GridBackground } from './Componentes/GridBackground';
import { TronTimer } from './Componentes/TronTimer';
import { ModeSelector } from './Componentes/ModeSelector';
import { TronButton } from './Componentes/TronButton';
import { SessionCounter } from './Componentes/SessionCounter';
import { COLORS, MODES, ModeType } from './Componentes/TronTheme';

export default function App() {
  // Cargar fuente Orbitron
  const [fontsLoaded] = useFonts({
  'Orbitron': require('./assets/fonts/Orbitron-Bold.ttf'),
  // Si quieres más variaciones:
  'Orbitron-Regular': require('./assets/fonts/Orbitron-Regular.ttf'),
  'Orbitron-Black': require('./assets/fonts/Orbitron-Black.ttf'),
});

  // Estados
  const [currentMode, setCurrentMode] = useState<ModeType>('pomodoro');
  const [time, setTime] = useState(MODES.pomodoro.time);
  const [totalTime, setTotalTime] = useState(MODES.pomodoro.time);
  const [isActive, setIsActive] = useState(false);
  const [sessions, setSessions] = useState(0);

  // Obtener configuración del modo actual
  const modeConfig = MODES[currentMode];

  // Efecto del temporizador
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    } else if (time === 0 && isActive) {
      // Timer terminó
      setIsActive(false);
      
      if (currentMode === 'pomodoro') {
        // Incrementar sesiones (máximo 4)
        setSessions((prev) => Math.min(prev + 1, 4));
        // Cambiar a descanso corto automáticamente
        handleModeChange('short');
      } else {
        // Volver a pomodoro después del descanso
        handleModeChange('pomodoro');
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, time, currentMode]);

  // Cambiar modo
  const handleModeChange = useCallback((mode: ModeType) => {
    setIsActive(false);
    setCurrentMode(mode);
    setTime(MODES[mode].time);
    setTotalTime(MODES[mode].time);
  }, []);

  // Control de timer
  const toggleTimer = () => setIsActive(!isActive);
  const stopTimer = () => {
    setIsActive(false);
    setTime(totalTime); // Resetear al tiempo total del modo
  };

  if (!fontsLoaded) {
    return null; // O un loading screen
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Fondo animado */}
      <GridBackground />
      
      {/* Línea de scan (efecto CRT) */}
      <View style={styles.scanline} />

      {/* Contenido principal */}
      <View style={styles.content}>
        {/* Título */}
        <Text style={[
          styles.title, 
          { color: modeConfig.color, textShadowColor: modeConfig.color }
        ]}>
          POMODORO
        </Text>

        {/* Selector de modo */}
        <ModeSelector 
          currentMode={currentMode} 
          onModeChange={handleModeChange} 
        />

        {/* Timer con anillo */}
        <TronTimer
          time={time}
          totalTime={totalTime}
          color={modeConfig.color}
          label={modeConfig.label}
          isRunning={isActive}
        />

        {/* Botones de control */}
        <View style={styles.buttonRow}>
          <TronButton
            title={isActive ? 'PAUSAR' : 'INICIAR'}
            onPress={toggleTimer}
            color={modeConfig.color}
            variant="primary"
            icon={isActive ? 'pause' : 'play'}
          />
          <TronButton
            title="REINICIAR"
            onPress={stopTimer}
            color={COLORS.red}
            variant="secondary"
            icon="refresh"
          />
        </View>

        {/* Contador de sesiones */}
        <SessionCounter count={sessions} />

        {/* Footer */}
        <Text style={styles.footer}>[ SISTEMA POMODORO v2.0 ]</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scanline: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
    opacity: 0.1,
    // Efecto de líneas de scan simulado con patrones
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    zIndex: 10,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 8,
    marginBottom: 20,
    fontFamily: 'Orbitron',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 20,
  },
  footer: {
    marginTop: 40,
    color: COLORS.grayDark,
    fontSize: 10,
    letterSpacing: 2,
  },
});