// Type declarations for the Electron preload API
// This extends the Window interface to include electronAPI

interface ElectronAPI {
  on: (channel: string, callback: (arg: unknown) => void) => void
  removeListener: (channel: string, callback: (arg: unknown) => void) => void
  removeAllListeners: (channel: string) => void
  send: (channel: string, arg: unknown) => void
  openExternal: (url: string) => Promise<void>
  platform: NodeJS.Platform
  pathBasename: (filePath: string) => string
}

interface Window {
  electronAPI: ElectronAPI
}
