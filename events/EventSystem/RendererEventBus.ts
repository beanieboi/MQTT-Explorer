import { PreloadEventBus } from './PreloadEventBus'
import { Rpc } from './Rpc'

export const rendererEvents = new PreloadEventBus()
export const rendererRpc = new Rpc(rendererEvents)
