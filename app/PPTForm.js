import { StyleSheet, View, Pressable, Image } from 'react-native';
import { Stack as MaterialStack, Text } from "@react-native-material/core";
import useGame from '../hooks/usePPT';
import { CHOICES } from '../valueobjects/PPTVO';

const choiceImages = {
  [CHOICES.ROCK]: require('../assets/rps/piedra.png'),
  [CHOICES.PAPER]: require('../assets/rps/papel.png'),
  [CHOICES.SCISSORS]: require('../assets/rps/tijeras.png'),
};

function ChoiceButton({ title, imgSrc, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.btnBase, pressed && styles.btnPressed]}
      android_ripple={{ borderless: false }}
      accessibilityRole="button"
      accessibilityLabel={`Elegir ${title}`}
    >
      <Image
        source={imgSrc}
        style={styles.btnImage}
        resizeMode="contain"
      />
      <Text style={styles.btnText}>{title}</Text>
    </Pressable>
  );
}

export default function GameForm() {
  const { playerChoice, computerChoice, result, playGame, gameState } = useGame();

  return (
    <MaterialStack style={styles.container} spacing={12}>
      <View style={styles.headline}>
        <Text variant="h6" style={styles.headlineText}>Piedra, Papel o Tijeras</Text>
      </View>

      <View style={styles.scoreCard}>
        <Text variant="h6" style={styles.scoreTitle}>Marcador</Text>
        <View style={styles.scoreRow}>
          <Text variant="subtitle1">Tú: {gameState?.playerScore ?? 0}</Text>
          <Text variant="subtitle1">CPU: {gameState?.computerScore ?? 0}</Text>
          <Text variant="subtitle1">Rondas: {gameState?.rounds ?? 0}</Text>
        </View>
      </View>

      <View style={styles.roundVisual}>
        <View style={styles.playerCol}>
          <Text variant="subtitle1" style={styles.choiceLabel}>Tu elección</Text>
          <Image
            source={playerChoice ? choiceImages[playerChoice] : null}
            style={styles.choiceImage}
            resizeMode="contain"
          />
          <Text variant="body2">{playerChoice ?? '—'}</Text>
        </View>

        <Text variant="h6" style={styles.vsText}>VS</Text>

        <View style={styles.playerCol}>
          <Text variant="subtitle1" style={styles.choiceLabel}>CPU</Text>
          <Image
            source={computerChoice ? choiceImages[computerChoice] : null}
            style={styles.choiceImage}
            resizeMode="contain"
          />
          <Text variant="body2">{computerChoice ?? '—'}</Text>
        </View>
      </View>

      <View style={styles.resultContainer}>
        <Text variant="h5">{result ?? 'Sin resultado aún'}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <ChoiceButton
          title="Piedra"
          imgSrc={choiceImages[CHOICES.ROCK]}
          onPress={() => playGame(CHOICES.ROCK)}
        />
        <ChoiceButton
          title="Papel"
          imgSrc={choiceImages[CHOICES.PAPER]}
          onPress={() => playGame(CHOICES.PAPER)}
        />
        <ChoiceButton
          title="Tijeras"
          imgSrc={choiceImages[CHOICES.SCISSORS]}
          onPress={() => playGame(CHOICES.SCISSORS)}
        />
      </View>
    </MaterialStack>
  );
}

const IMG_SIZE = 72;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    alignItems: 'center',
  },
  headline: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 4,
  },
  headlineText: {
    fontWeight: '700',
  },
  scoreCard: {
    width: '100%',
    padding: 12,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ddd',
  },
  scoreTitle: {
    marginBottom: 8,
    fontWeight: '600',
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  roundVisual: {
    width: '100%',
    marginTop: 8,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  playerCol: {
    alignItems: 'center',
    minWidth: 120,
  },
  choiceLabel: {
    marginBottom: 4,
    fontWeight: '600',
  },
  choiceImage: {
    width: IMG_SIZE,
    height: IMG_SIZE,
    marginVertical: 6,
  },
  vsText: {
    fontWeight: '700',
    marginHorizontal: 8,
  },

  resultContainer: {
    marginVertical: 4,
    alignItems: 'center',
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 8,
    columnGap: 8,
  },
  btnBase: {
    minWidth: 96,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#1976d2',
    alignItems: 'center',
  },
  btnPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  btnImage: {
    width: 36,
    height: 36,
    marginBottom: 4,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
