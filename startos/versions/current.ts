import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.0:6',
  releaseNotes: {
    en_US:
      'Stopping Payment Name no longer waits for a health check that is still running.',
    es_ES:
      'Detener Payment Name ya no espera a una comprobación de estado que sigue en curso.',
    de_DE:
      'Das Stoppen von Payment Name wartet nicht mehr auf eine noch laufende Zustandsprüfung.',
    pl_PL: 'Zatrzymanie Payment Name nie czeka już na trwającą kontrolę stanu.',
    fr_FR:
      "L'arrêt de Payment Name n'attend plus une vérification d'état encore en cours.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
