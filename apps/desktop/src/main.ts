import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { PrismaClient } from '../../../packages/database/node_modules/@prisma/client';

const prisma = new PrismaClient();

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadURL('http://localhost:4200');
}

ipcMain.handle('todo:list', async () => {
  return prisma.todo.findMany({
    orderBy: { createdAt: 'desc' },
  });
});

ipcMain.handle('todo:create', async (_event, title: string) => {
  return prisma.todo.create({
    data: { title },
  });
});

ipcMain.handle('todo:toggle', async (_event, id: number, completed: boolean) => {
  return prisma.todo.update({
    where: { id },
    data: { completed },
  });
});

ipcMain.handle('todo:delete', async (_event, id: number) => {
  return prisma.todo.delete({
    where: { id },
  });
});

app.whenReady().then(createWindow);

app.on('window-all-closed', async () => {
  await prisma.$disconnect();

  if (process.platform !== 'darwin') {
    app.quit();
  }
});