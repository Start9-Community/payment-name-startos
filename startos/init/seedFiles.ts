import { paymentNameJson } from '../fileModels/payment-name.json'
import { sdk } from '../sdk'

export const seedFiles = sdk.setupOnInit(async (effects) => {
  // Malformed settings fail init rather than reset the monitoring configuration.
  await paymentNameJson.update(
    effects,
    (current) => current ?? paymentNameJson.validate({}),
  )
})
