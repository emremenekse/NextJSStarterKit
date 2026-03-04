type Listener = (isLoading: boolean) => void;

class LoadingStore {
  private loadingCount = 0;
  private listeners = new Set<Listener>();

  startLoading() {
    this.loadingCount += 1;
    this.emit();
  }

  stopLoading() {
    this.loadingCount = Math.max(0, this.loadingCount - 1);
    this.emit();
  }

  getState() {
    return this.loadingCount > 0;
  }

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    listener(this.getState());

    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    const state = this.getState();
    this.listeners.forEach((listener) => listener(state));
  }
}

export const loadingStore = new LoadingStore();
