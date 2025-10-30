import { openAIGetCompletion } from '~/utils/openai'

export class AgiService {
  async generateMpn(variantName: string) {
    return openAIGetCompletion(
      `Given the Model Part Number (MPN) for the "${variantName}", please provide the most likely model number for the EU variant. Return only the model number, without any additional information.`
    )
  }
}
