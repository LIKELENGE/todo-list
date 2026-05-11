import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('todoApi', {
  list: () => ipcRenderer.invoke('todo:list'),
  create: (title: string) => ipcRenderer.invoke('todo:create', title),
  toggle: (id: number, completed: boolean) =>
    ipcRenderer.invoke('todo:toggle', id, completed),
  delete: (id: number) => ipcRenderer.invoke('todo:delete', id),
});