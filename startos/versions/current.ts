import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.0:6',
  releaseNotes: {
    en_US:
      'Stopping Payment Name no longer waits for a health check that is still running. If the settings file cannot be read, Payment Name now keeps a copy of it and starts with payment name publishing off, instead of failing to start.',
    es_ES:
      'Detener Payment Name ya no espera a una comprobación de estado que sigue en curso. Si no se puede leer el archivo de ajustes, Payment Name ahora guarda una copia y se inicia con la publicación del nombre de pago desactivada, en lugar de no iniciarse.',
    de_DE:
      'Das Stoppen von Payment Name wartet nicht mehr auf eine noch laufende Zustandsprüfung. Wenn die Einstellungsdatei nicht gelesen werden kann, behält Payment Name jetzt eine Kopie davon und startet mit deaktivierter Veröffentlichung des Zahlungsnamens, statt nicht zu starten.',
    pl_PL:
      'Zatrzymanie Payment Name nie czeka już na trwającą kontrolę stanu. Jeśli nie można odczytać pliku ustawień, Payment Name zachowuje teraz jego kopię i uruchamia się z wyłączonym publikowaniem nazwy płatności, zamiast się nie uruchamiać.',
    fr_FR:
      "L'arrêt de Payment Name n'attend plus une vérification d'état encore en cours. Si le fichier de réglages est illisible, Payment Name en conserve désormais une copie et démarre avec la publication du nom de paiement désactivée, au lieu de ne pas démarrer.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
