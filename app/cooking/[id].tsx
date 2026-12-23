import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  StyleSheet,
  TouchableOpacity,
  View,
  Vibration,
  Share,
  Image,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import * as StoreReview from 'expo-store-review';
import { useIngredientes } from '@/context/IngredientesContext';
import { useWeeklyMenu } from '@/context/WeeklyMenuContext';
import { useLogros } from '@/context/LogrosContext'; // 🔴 FIX
import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { AppButton } from '@/components/ui/AppButton';
import { CookingStep } from '@/components/cooking/CookingStep';
import { CookingResumeCard } from '@/components/cooking/CookingResumeCard';
import { RECETAS } from '@/data/recetas';
import { Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Styles = ReturnType<typeof createStyles>;

// ======================================================
// 👨‍🍳 COOKING SCREEN
// ======================================================
export default function CookingScreen() {
  const { id, costo } = useLocalSearchParams();
  const { prepararReceta } = useIngredientes();
  const { marcarDiasPorReceta } = useWeeklyMenu();
  const { registrarRecetaCocinada } = useLogros(); // 🔴 FIX

  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const viewShotRef = useRef<any>(null);

  const receta = RECETAS.find((item) => item.id === String(id));

  const [pasoActual, setPasoActual] = useState(0);
  const [timerActivo, setTimerActivo] = useState(false);
  const [segundosRestantes, setSegundosRestantes] = useState(0);
  const [terminado, setTerminado] = useState(false);
  const [mostrarContinuar, setMostrarContinuar] = useState(false);
  const [mostrarRespuesta, setMostrarRespuesta] = useState(false);
  const scrollRef = useRef<any>(null);

  const subirPantalla = () => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    }, 120);
  };

  useEffect(() => {
    const cargarProgreso = async () => {
      try {
        const guardado = await AsyncStorage.getItem(`cocina_${id}`);
        if (!guardado) return;
        const datos = JSON.parse(guardado);
        if (
          typeof datos?.paso === 'number' &&
          Number.isInteger(datos.paso) &&
          datos.paso > 0 &&
          receta &&
          datos.paso < receta.pasos.length
        ) {
          setPasoActual(datos.paso);
          setMostrarContinuar(true);
        }
      } catch {
        // Si el progreso está corrupto, iniciamos de cero
      }
    };
    cargarProgreso();
  }, [id, receta]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }, [pasoActual]);

  useEffect(() => {
    if (!timerActivo) return;
    const interval = setInterval(() => {
      setSegundosRestantes((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimerActivo(false);
          Vibration.vibrate([500, 500, 500]);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          Alert.alert('⏰ ¡Tiempo terminado!', 'Revisa tu preparación. El paso ha concluido.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerActivo]);

  const iniciarTemporizador = (tiempoTexto?: string) => {
    if (!tiempoTexto) return;
    const match = tiempoTexto.match(/(\d+)/);
    if (!match) return;
    let minutos = parseInt(match[1]);
    if (tiempoTexto.toLowerCase().includes('hora')) minutos = minutos * 60;
    setSegundosRestantes(minutos * 60);
    setTimerActivo(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const formatearTiempo = (totalSegundos: number) => {
    const min = Math.floor(totalSegundos / 60);
    const seg = totalSegundos % 60;
    return `${min.toString().padStart(2, '0')}:${seg.toString().padStart(2, '0')}`;
  };

  const guardarProgreso = async (paso: number) => {
    await AsyncStorage.setItem(
      `cocina_${id}`,
      JSON.stringify({ receta: id, paso })
    );
  };

  const compartirLogroImagen = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      if (!viewShotRef.current) return;
      const uri = await viewShotRef.current.capture?.();
      if (uri && (await Sharing.isAvailableAsync())) {
        await Sharing.shareAsync(uri, {
          dialogTitle: 'Compartir mi logro',
          mimeType: 'image/png',
        });
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo generar la imagen para compartir.');
    }
  };

  const compartirLogroTexto = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      const mensaje = `¡Acabo de preparar *${receta?.titulo}* con Chef Luna! 🧑‍🍳✨🔥\n\nDescarga la app y cocina como un chef: https://play.google.com/store/apps/details?id=com.lunacode.cocinaencrisis`;
      await Share.share({ message: mensaje });
    } catch (error) {
      console.error(error);
    }
  };

  const confirmarSalida = () => {
    if (pasoActual === 0 && !mostrarContinuar) {
      router.back();
      return;
    }
    Alert.alert(
      '¿Salir de la preparación?',
      'Tu progreso está guardado y podrás continuar después.',
      [
        { text: 'Seguir cocinando', style: 'cancel' },
        { text: 'Salir', onPress: () => router.back() },
      ]
    );
  };

  if (!receta) {
    return (
      <Screen style={styles.screen}>
        <View style={styles.notFoundCard}>
          <View style={styles.notFoundIcon}>
            <MaterialCommunityIcons name="silverware-clean" size={38} color={theme.accent} />
          </View>
          <AppText style={styles.notFoundEyebrow}>CHEF LUNA</AppText>
          <AppText style={styles.notFoundTitle}>Receta no encontrada</AppText>
          <AppText style={styles.notFoundText}>
            No pude abrir esta preparación. Podemos volver al catálogo y elegir otra receta.
          </AppText>
          <TouchableOpacity
            activeOpacity={0.86}
            style={styles.notFoundButton}
            onPress={() => router.replace('/(tabs)/explore')}
          >
            <AppText style={styles.notFoundButtonText}>Ver recetas</AppText>
            <MaterialCommunityIcons name="arrow-right" size={18} color={theme.primaryText} />
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }

  const paso = receta.pasos[pasoActual];
  const pasoActualData = typeof paso === 'string' ? null : paso;
  const porcentaje = receta.pasos.length === 0 ? 0 : Math.round(((pasoActual + 1) / receta.pasos.length) * 100);
  const ultimoPaso = pasoActual >= receta.pasos.length - 1;

  if (terminado) {
    return (
      <Screen style={styles.screen}>
        <View style={styles.finishedHero}>
          <View style={styles.finishedIcon}>
            <MaterialCommunityIcons name="check-bold" size={34} color={theme.primaryText} />
          </View>
          <AppText style={styles.finishedEyebrow}>MISIÓN CUMPLIDA</AppText>
          <AppText style={styles.finishedTitle}>¡Platillo terminado!</AppText>
          <AppText style={styles.finishedRecipe}>{receta.titulo}</AppText>
          <AppText style={styles.finishedText}>
            {receta.chefFinal ?? `Preparaste ${receta.titulo}. Ya forma parte de tu historial.`}
          </AppText>
        </View>

        {receta.señalesExito && (
          <View style={styles.successCard}>
            <View style={styles.successHeader}>
              <View style={styles.successIcon}>
                <MaterialCommunityIcons name="eye-outline" size={22} color={theme.accent} />
              </View>
              <View style={styles.successHeaderText}>
                <AppText style={styles.successEyebrow}>CHEQUEO FINAL</AppText>
                <AppText style={styles.successTitle}>Así debe quedar</AppText>
              </View>
            </View>
            <SuccessItem
              icon="eye-outline"
              label="Vista"
              value={receta.señalesExito.vista}
              styles={styles}
              color={theme.accent}
            />
            <SuccessItem
              icon="flower-outline"
              label="Aroma"
              value={receta.señalesExito.olor}
              styles={styles}
              color={theme.accent}
            />
            <SuccessItem
              icon="silverware-fork-knife"
              label="Textura"
              value={receta.señalesExito.textura}
              styles={styles}
              color={theme.accent}
            />
          </View>
        )}

        <View style={styles.historyNotice}>
          <MaterialCommunityIcons name="history" size={22} color={theme.success} />
          <View style={styles.historyNoticeContent}>
            <AppText style={styles.historyNoticeTitle}>Guardada en tu historial</AppText>
            <AppText style={styles.historyNoticeText}>
              Chef Luna recordará que ya preparaste esta receta.
            </AppText>
          </View>
        </View>

        <View style={styles.shareRow}>
          <TouchableOpacity activeOpacity={0.8} style={styles.shareButton} onPress={compartirLogroImagen}>
            <MaterialCommunityIcons name="image-multiple-outline" size={20} color={theme.accent} />
            <AppText style={styles.shareButtonText}>Compartir Tarjeta</AppText>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8} style={styles.shareButton} onPress={compartirLogroTexto}>
            <MaterialCommunityIcons name="text-box-outline" size={20} color={theme.accent} />
            <AppText style={styles.shareButtonText}>Compartir Texto</AppText>
          </TouchableOpacity>
        </View>

        <AppButton style={styles.finishedButton} onPress={() => router.replace('/(tabs)')}>
          Volver a Mi Cocina
        </AppButton>

        <View style={styles.hiddenContainer} pointerEvents="none">
          <ViewShot ref={viewShotRef} options={{ format: 'png', quality: 1.0 }}>
            <View style={styles.shareCard}>
              <View style={styles.shareCardHeader}>
                <MaterialCommunityIcons name="chef-hat" size={50} color={theme.accent} />
                <AppText style={styles.shareCardBrand}>CHEF LUNA</AppText>
              </View>
              <AppText style={styles.shareCardEyebrow}>¡MISIÓN CUMPLIDA!</AppText>
              <AppText style={styles.shareCardTitle}>{receta.titulo}</AppText>
              <View style={styles.shareCardDivider} />
              <AppText style={styles.shareCardText}>
                Acabo de preparar esta delicia. ¡Descarga la app y conviértete en un chef estrella! 🌟
              </AppText>
              <View style={styles.shareCardFooter}>
                <AppText style={styles.shareCardFooterText}>chefluna.app</AppText>
              </View>
            </View>
          </ViewShot>
        </View>
      </Screen>
    );
  }

  return (
    <Screen scrollRef={scrollRef} style={styles.screen}>
      {timerActivo && (
        <View style={styles.floatingTimer}>
          <MaterialCommunityIcons name="timer-sand" size={24} color={theme.primaryText} />
          <AppText style={styles.floatingTimerText}>{formatearTiempo(segundosRestantes)}</AppText>
          <TouchableOpacity onPress={() => setTimerActivo(false)} style={styles.cancelTimer}>
            <MaterialCommunityIcons name="close" size={20} color={theme.danger} />
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <TouchableOpacity activeOpacity={0.82} style={styles.backButton} onPress={confirmarSalida}>
            <MaterialCommunityIcons name="arrow-left" size={22} color={theme.text} />
          </TouchableOpacity>
          <View style={styles.heroIdentity}>
            <AppText style={styles.heroEyebrow}>COCINANDO CON CHEF LUNA</AppText>
            <AppText numberOfLines={2} style={styles.heroTitle}>{receta.titulo}</AppText>
          </View>
          <View style={styles.stepBadge}>
            <AppText style={styles.stepBadgeValue}>{pasoActual + 1}</AppText>
            <AppText style={styles.stepBadgeLabel}>DE {receta.pasos.length}</AppText>
          </View>
        </View>

        <View style={styles.progressHeader}>
          <AppText style={styles.progressLabel}>PROGRESO</AppText>
          <AppText style={styles.progressPercent}>{porcentaje}%</AppText>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${porcentaje}%` }]} />
        </View>
        <AppText style={styles.progressCaption}>
          {ultimoPaso ? 'Último paso. Ya casi está listo.' : `Paso ${pasoActual + 1} de ${receta.pasos.length}`}
        </AppText>
      </View>

      {mostrarContinuar && (
        <CookingResumeCard
          receta={receta.titulo}
          paso={pasoActual}
          total={receta.pasos.length}
          tituloPaso={typeof paso === 'string' ? paso : paso.titulo}
          onContinuar={() => setMostrarContinuar(false)}
        />
      )}

      <View style={styles.chefCard}>
        <View style={styles.chefHeader}>
          <View style={styles.chefIcon}>
            <MaterialCommunityIcons name="chef-hat" size={25} color={theme.accent} />
          </View>
          <View style={styles.chefIdentity}>
            <AppText style={styles.chefEyebrow}>CHEF LUNA</AppText>
            <AppText style={styles.chefTitle}>Pon atención a este paso</AppText>
          </View>
          {pasoActualData?.nivelImportancia === 'critico' && (
            <View style={styles.criticalBadge}>
              <MaterialCommunityIcons name="fire" size={13} color={theme.danger} />
              <AppText style={styles.criticalBadgeText}>CRÍTICO</AppText>
            </View>
          )}
          {pasoActualData?.nivelImportancia === 'clave' && (
            <View style={styles.keyBadge}>
              <MaterialCommunityIcons name="star-four-points" size={12} color={theme.accent} />
              <AppText style={styles.keyBadgeText}>CLAVE</AppText>
            </View>
          )}
        </View>
        <AppText style={styles.chefText}>
          {pasoActualData?.mensajeChef ?? 'Concéntrate en este paso. La paciencia mejora el sabor.'}
        </AppText>

        {pasoActualData?.objetivo && (
          <View style={styles.objectiveCard}>
            <View style={styles.objectiveIcon}>
              <MaterialCommunityIcons name="target" size={18} color={theme.accent} />
            </View>
            <View style={styles.objectiveContent}>
              <AppText style={styles.objectiveLabel}>OBJETIVO DEL PASO</AppText>
              <AppText style={styles.objectiveText}>{pasoActualData.objetivo}</AppText>
            </View>
          </View>
        )}

        {pasoActualData?.nivelImportancia === 'clave' && (
          <View style={styles.importantNotice}>
            <MaterialCommunityIcons name="star-outline" size={19} color={theme.accent} />
            <AppText style={styles.importantText}>
              Este paso influye directamente en el resultado final.
            </AppText>
          </View>
        )}

        {pasoActualData?.nivelImportancia === 'critico' && (
          <View style={styles.criticalNotice}>
            <MaterialCommunityIcons name="alert-outline" size={20} color={theme.danger} />
            <AppText style={styles.criticalText}>
              Paso crítico. Hazlo con calma y verifica el resultado antes de continuar.
            </AppText>
          </View>
        )}
      </View>

      {pasoActualData?.chefPregunta && (
        <View style={styles.questionCard}>
          <View style={styles.questionHeader}>
            <View style={styles.questionIcon}>
              <MaterialCommunityIcons name="head-question-outline" size={22} color={theme.success} />
            </View>
            <View style={styles.questionHeaderText}>
              <AppText style={styles.questionEyebrow}>APRENDE MIENTRAS COCINAS</AppText>
              <AppText style={styles.questionTitle}>Pregunta de Chef Luna</AppText>
            </View>
          </View>
          <AppText style={styles.questionText}>{pasoActualData.chefPregunta}</AppText>
          {!mostrarRespuesta && (
            <TouchableOpacity activeOpacity={0.84} style={styles.answerButton} onPress={() => setMostrarRespuesta(true)}>
              <MaterialCommunityIcons name="lightbulb-outline" size={17} color={theme.primaryText} />
              <AppText style={styles.answerButtonText}>Ver respuesta</AppText>
            </TouchableOpacity>
          )}
          {mostrarRespuesta && pasoActualData.respuestaEsperada && (
            <View style={styles.answerBox}>
              <View style={styles.answerLabelRow}>
                <MaterialCommunityIcons name="lightbulb-on-outline" size={17} color={theme.accent} />
                <AppText style={styles.answerLabel}>RESPUESTA CHEF LUNA</AppText>
              </View>
              <AppText style={styles.answerText}>{pasoActualData.respuestaEsperada}</AppText>
            </View>
          )}
        </View>
      )}

      <View style={styles.stepSection}>
        <View style={styles.stepSectionHeader}>
          <AppText style={styles.stepSectionEyebrow}>AHORA HAZ ESTO</AppText>
          <AppText style={styles.stepSectionTitle}>Paso {pasoActual + 1}</AppText>
        </View>

        {pasoActualData?.tiempo && !timerActivo && (
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.timerButton}
            onPress={() => iniciarTemporizador(pasoActualData.tiempo)}
          >
            <MaterialCommunityIcons name="timer-outline" size={22} color={theme.primaryText} />
            <AppText style={styles.timerButtonText}>
              Iniciar temporizador: {pasoActualData.tiempo}
            </AppText>
          </TouchableOpacity>
        )}

        <CookingStep
          titulo={receta.titulo}
          paso={paso}
          numero={pasoActual + 1}
          total={receta.pasos.length}
          puedeRetroceder={pasoActual > 0}
          puedeAvanzar={pasoActual < receta.pasos.length - 1}
          onPrev={() => {
            const anterior = Math.max(0, pasoActual - 1);
            setMostrarRespuesta(false);
            setPasoActual(anterior);
            guardarProgreso(anterior);
            subirPantalla();
          }}
          onNext={async () => {
            if (ultimoPaso) {
              await AsyncStorage.removeItem(`cocina_${id}`);
              prepararReceta(receta.id, Number(costo) || 0);
              marcarDiasPorReceta(receta.id);
              await registrarRecetaCocinada(receta.id); // 🔴 FIX
              setTerminado(true);
              setTimeout(async () => {
                try {
                  if (await StoreReview.hasAction()) {
                    await StoreReview.requestReview();
                  }
                } catch (error) {
                  console.log('Error al pedir reseña', error);
                }
              }, 1500);
              return;
            }
            const siguiente = pasoActual + 1;
            setPasoActual(siguiente);
            setMostrarRespuesta(false);
            await guardarProgreso(siguiente);
          }}
        />
      </View>

      {!ultimoPaso && (
        <View style={styles.nextHint}>
          <MaterialCommunityIcons name="chef-hat" size={21} color={theme.accent} />
          <View style={styles.nextHintContent}>
            <AppText style={styles.nextHintTitle}>Sin prisas</AppText>
            <AppText style={styles.nextHintText}>
              Avanza solo cuando este paso haya quedado como esperas.
            </AppText>
          </View>
        </View>
      )}
    </Screen>
  );
}

// ======================================================
// ✅ SUCCESS ITEM
// ======================================================
function SuccessItem({
  icon,
  label,
  value,
  styles,
  color,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  label: string;
  value: string;
  styles: Styles;
  color: string;
}) {
  return (
    <View style={styles.successItem}>
      <View style={styles.successItemIcon}>
        <MaterialCommunityIcons name={icon} size={18} color={color} />
      </View>
      <View style={styles.successItemContent}>
        <AppText style={styles.successItemLabel}>{label}</AppText>
        <AppText style={styles.successItemText}>{value}</AppText>
      </View>
    </View>
  );
}

// ======================================================
// 🎨 STYLES (tematizados)
// ======================================================
const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    screen: {
      backgroundColor: theme.background,
      paddingBottom: 140,
    },
    hero: {
      backgroundColor: theme.card,
      borderRadius: 26,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 19,
      marginBottom: 16,
    },
    heroTop: { flexDirection: 'row', alignItems: 'center' },
    backButton: {
      width: 44,
      height: 44,
      borderRadius: 15,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 11,
    },
    heroIdentity: { flex: 1 },
    heroEyebrow: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.5,
    },
    heroTitle: {
      color: theme.text,
      fontSize: 20,
      lineHeight: 25,
      fontWeight: '900',
      marginTop: 3,
    },
    stepBadge: {
      minWidth: 51,
      height: 51,
      borderRadius: 16,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 9,
    },
    stepBadgeValue: { color: theme.accent, fontSize: 18, fontWeight: '900' },
    stepBadgeLabel: { color: theme.textMuted, fontSize: 6, fontWeight: '900', letterSpacing: 0.8 },
    progressHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 19,
    },
    progressLabel: { color: theme.textMuted, fontSize: 8, fontWeight: '900', letterSpacing: 1.3 },
    progressPercent: { color: theme.accent, fontSize: 14, fontWeight: '900' },
    progressTrack: {
      height: 8,
      backgroundColor: theme.divider,
      borderRadius: 999,
      overflow: 'hidden',
      marginTop: 9,
    },
    progressFill: { height: '100%', backgroundColor: theme.accent, borderRadius: 999 },
    progressCaption: { color: theme.textMuted, fontSize: 10, fontWeight: '700', marginTop: 7 },
    chefCard: {
      marginTop: Spacing.md,
      backgroundColor: theme.card,
      borderRadius: 23,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
    },
    chefHeader: { flexDirection: 'row', alignItems: 'center' },
    chefIcon: {
      width: 48,
      height: 48,
      borderRadius: 16,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 11,
    },
    chefIdentity: { flex: 1 },
    chefEyebrow: { color: theme.accent, fontSize: 8, fontWeight: '900', letterSpacing: 1.4 },
    chefTitle: { color: theme.text, fontSize: 16, fontWeight: '900', marginTop: 2 },
    chefText: { marginTop: 15, color: theme.text, fontSize: 14, lineHeight: 22 },
    keyBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: theme.accent + '22',
    },
    keyBadgeText: { color: theme.accent, fontSize: 7, fontWeight: '900' },
    criticalBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: theme.danger + '22',
    },
    criticalBadgeText: { color: theme.danger, fontSize: 7, fontWeight: '900' },
    objectiveCard: {
      marginTop: 15,
      flexDirection: 'row',
      backgroundColor: theme.inputBg,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 12,
    },
    objectiveIcon: {
      width: 36,
      height: 36,
      borderRadius: 12,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    objectiveContent: { flex: 1 },
    objectiveLabel: { color: theme.textMuted, fontSize: 7, fontWeight: '900', letterSpacing: 1.1 },
    objectiveText: { color: theme.text, fontSize: 12, lineHeight: 18, fontWeight: '700', marginTop: 3 },
    importantNotice: {
      marginTop: 12,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      backgroundColor: theme.accent + '22',
      borderRadius: 14,
      padding: 11,
    },
    importantText: { flex: 1, color: theme.accent, fontSize: 11, lineHeight: 17, fontWeight: '800' },
    criticalNotice: {
      marginTop: 12,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      backgroundColor: theme.danger + '22',
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.danger,
      padding: 11,
    },
    criticalText: { flex: 1, color: theme.danger, fontSize: 11, lineHeight: 17, fontWeight: '800' },
    questionCard: {
      marginTop: 16,
      backgroundColor: theme.card,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: theme.success,
      padding: 17,
    },
    questionHeader: { flexDirection: 'row', alignItems: 'center' },
    questionIcon: {
      width: 44,
      height: 44,
      borderRadius: 14,
      backgroundColor: theme.success + '33',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    questionHeaderText: { flex: 1 },
    questionEyebrow: { color: theme.success, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    questionTitle: { color: theme.text, fontSize: 16, fontWeight: '900', marginTop: 2 },
    questionText: { marginTop: 14, color: theme.text, fontSize: 14, lineHeight: 21, fontWeight: '700' },
    answerButton: {
      marginTop: 15,
      minHeight: 44,
      borderRadius: 14,
      backgroundColor: theme.success,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
    },
    answerButtonText: { color: theme.primaryText, fontSize: 11, fontWeight: '900' },
    answerBox: {
      marginTop: 15,
      backgroundColor: theme.inputBg,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 13,
    },
    answerLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    answerLabel: { color: theme.accent, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    answerText: { color: theme.text, fontSize: 13, lineHeight: 20, fontWeight: '700', marginTop: 8 },
    stepSection: { marginTop: 25 },
    stepSectionHeader: { marginBottom: 12 },
    stepSectionEyebrow: { color: theme.accent, fontSize: 8, fontWeight: '900', letterSpacing: 1.5 },
    stepSectionTitle: { color: theme.text, fontSize: 23, fontWeight: '900', marginTop: 3 },
    nextHint: {
      marginTop: 18,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 10,
      backgroundColor: theme.inputBg,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 14,
    },
    nextHintContent: { flex: 1 },
    nextHintTitle: { color: theme.text, fontSize: 12, fontWeight: '900' },
    nextHintText: { color: theme.textMuted, fontSize: 11, lineHeight: 17, marginTop: 2 },
    finishedHero: {
      marginTop: Spacing.xl,
      backgroundColor: theme.card,
      borderRadius: 27,
      borderWidth: 1,
      borderColor: theme.success,
      padding: 26,
      alignItems: 'center',
    },
    finishedIcon: {
      width: 72,
      height: 72,
      borderRadius: 24,
      backgroundColor: theme.success,
      alignItems: 'center',
      justifyContent: 'center',
    },
    finishedEyebrow: { color: theme.success, fontSize: 8, fontWeight: '900', letterSpacing: 1.6, marginTop: 16 },
    finishedTitle: { color: theme.text, textAlign: 'center', fontSize: 27, fontWeight: '900', marginTop: 5 },
    finishedRecipe: { color: theme.success, textAlign: 'center', fontSize: 16, fontWeight: '900', marginTop: 7 },
    finishedText: { color: theme.textMuted, textAlign: 'center', marginTop: 12, lineHeight: 21, fontSize: 13 },
    finishedButton: { marginTop: Spacing.xl, width: '100%' },
    successCard: {
      marginTop: Spacing.lg,
      backgroundColor: theme.card,
      borderRadius: 23,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
    },
    successHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    successIcon: {
      width: 45,
      height: 45,
      borderRadius: 15,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    successHeaderText: { flex: 1 },
    successEyebrow: { color: theme.accent, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    successTitle: { color: theme.text, fontWeight: '900', fontSize: 17, marginTop: 2 },
    successItem: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 11, borderTopWidth: 1, borderTopColor: theme.divider },
    successItemIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: theme.iconBg, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
    successItemContent: { flex: 1 },
    successItemLabel: { color: theme.textMuted, fontSize: 8, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase' },
    successItemText: { color: theme.text, fontSize: 12, lineHeight: 18, marginTop: 3 },
    historyNotice: { marginTop: 16, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.inputBg, borderRadius: 17, padding: 14, borderWidth: 1, borderColor: theme.cardBorder },
    historyNoticeContent: { flex: 1, marginLeft: 10 },
    historyNoticeTitle: { color: theme.text, fontSize: 12, fontWeight: '900' },
    historyNoticeText: { color: theme.textMuted, fontSize: 10, lineHeight: 16, marginTop: 2 },
    notFoundCard: { marginTop: 60, backgroundColor: theme.card, borderRadius: 27, borderWidth: 1, borderColor: theme.cardBorder, padding: 28, alignItems: 'center' },
    notFoundIcon: { width: 76, height: 76, borderRadius: 24, backgroundColor: theme.iconBg, alignItems: 'center', justifyContent: 'center' },
    notFoundEyebrow: { color: theme.accent, fontSize: 8, fontWeight: '900', letterSpacing: 1.5, marginTop: 17 },
    notFoundTitle: { color: theme.text, fontSize: 22, fontWeight: '900', marginTop: 5 },
    notFoundText: { color: theme.textMuted, fontSize: 13, lineHeight: 20, textAlign: 'center', marginTop: 8 },
    notFoundButton: { marginTop: 20, minHeight: 48, paddingHorizontal: 18, borderRadius: 16, backgroundColor: theme.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
    notFoundButtonText: { color: theme.primaryText, fontSize: 12, fontWeight: '900' },
    timerButton: { backgroundColor: theme.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderRadius: 16, marginBottom: 16, gap: 8 },
    timerButtonText: { color: theme.primaryText, fontSize: 14, fontWeight: '900' },
    floatingTimer: { position: 'absolute', top: 50, alignSelf: 'center', backgroundColor: theme.accent, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 999, zIndex: 100, shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10, elevation: 10, gap: 10 },
    floatingTimerText: { color: theme.primaryText, fontSize: 24, fontWeight: '900', fontVariant: ['tabular-nums'] },
    cancelTimer: { marginLeft: 10, backgroundColor: theme.primaryText, borderRadius: 99, padding: 4 },

    shareRow: { flexDirection: 'row', gap: 10, marginTop: 20 },
    shareButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 14,
      paddingVertical: 14,
      gap: 8,
    },
    shareButtonText: { color: theme.accent, fontSize: 12, fontWeight: '900' },
    hiddenContainer: { position: 'absolute', top: -9999, opacity: 0 },
    shareCard: {
      width: 400,
      backgroundColor: theme.background,
      padding: 30,
      borderRadius: 24,
      borderWidth: 2,
      borderColor: theme.accent,
    },
    shareCardHeader: { alignItems: 'center', marginBottom: 15 },
    shareCardBrand: { color: theme.accent, fontSize: 16, fontWeight: '900', letterSpacing: 4, marginTop: 10 },
    shareCardEyebrow: { color: theme.success, fontSize: 12, fontWeight: '900', letterSpacing: 2, textAlign: 'center', marginBottom: 8 },
    shareCardTitle: { color: theme.text, fontSize: 26, fontWeight: '900', textAlign: 'center', marginBottom: 20 },
    shareCardDivider: { height: 1, backgroundColor: theme.divider, marginBottom: 20 },
    shareCardText: { color: theme.textMuted, fontSize: 16, textAlign: 'center', lineHeight: 24, marginBottom: 25 },
    shareCardFooter: { alignItems: 'center', backgroundColor: theme.inputBg, paddingVertical: 10, borderRadius: 12 },
    shareCardFooterText: { color: theme.accent, fontSize: 14, fontWeight: '800' },
  });