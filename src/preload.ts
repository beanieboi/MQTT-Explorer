import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron'
import * as os from 'os'
import * as path from 'path'

export interface ElectronAPI {
  on: (channel: string, callback: (arg: unknown) => void) => void
  removeListener: (channel: string, callback: (arg: unknown) => void) => void
  removeAllListeners: (channel: string) => void
  send: (channel: string, arg: unknown) => void
  openExternal: (url: string) => Promise<void>
  platform: NodeJS.Platform
  pathBasename: (filePath: string) => string
}

// Store mapping of original callbacks to wrapped callbacks for removal
const callbackMap = new WeakMap<(arg: unknown) => void, (event: IpcRendererEvent, arg: unknown) => void>()

const electronAPI: ElectronAPI = {
  on: (channel: string, callback: (arg: unknown) => void) => {
    const wrappedCallback = (_event: IpcRendererEvent, arg: unknown) => callback(arg)
    callbackMap.set(callback, wrappedCallback)
    ipcRenderer.on(channel, wrappedCallback)
  },

  removeListener: (channel: string, callback: (arg: unknown) => void) => {
    const wrappedCallback = callbackMap.get(callback)
    if (wrappedCallback) {
      ipcRenderer.removeListener(channel, wrappedCallback)
      callbackMap.delete(callback)
    }
  },

  removeAllListeners: (channel: string) => {
    ipcRenderer.removeAllListeners(channel)
  },

  send: (channel: string, arg: unknown) => {
    ipcRenderer.send(channel, arg)
  },

  openExternal: async (url: string): Promise<void> => {
    return ipcRenderer.invoke('shell:openExternal', url)
  },

  platform: os.platform(),

  pathBasename: (filePath: string): string => {
    return path.basename(filePath)
  },
}

contextBridge.exposeInMainWorld('electronAPI', electronAPI)
