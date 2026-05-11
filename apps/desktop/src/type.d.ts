export {};

declare global {
  interface Window {
    todoApi: {
      list: () => Promise<any[]>;
      create: (title: string) => Promise<any>;
      toggle: (id: number, completed: boolean) => Promise<any>;
      delete: (id: number) => Promise<any>;
    };
  }
}