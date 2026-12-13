import type { Site } from '../types'
import { config } from './config'
import { content } from './content'
import { llmsTxt } from './llms'

export const clayStreet: Site = { config, content, llmsTxt }
