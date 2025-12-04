import { ipcMain } from 'electron'

import { IpcMainEventBus } from './IpcMainEventBus'
import { Rpc } from './Rpc'

export const backendEvents = new IpcMainEventBus(ipcMain)
export const backendRpc = new Rpc(backendEvents)
