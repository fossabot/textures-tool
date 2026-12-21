import { fileType, formatVer, openWith } from "../helpers/format";
import { createVirtualInput } from "../helpers/virtualInput";
import { useStore } from "../store";

export const exportProject = (): void => {
  const store = useStore();
  const json = JSON.stringify({
    openWith,
    formatVer,
    state: store.$state,
  });

  const blob = new Blob([json], { type: fileType });

  const date = new Date().toISOString();
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `textures-${date}.json`;
  link.click();

  URL.revokeObjectURL(url);
};

export const importProject = (): void => {
  const handleImport = (event: Event): void => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      processFile(file);
    }

    input.remove();
  };

  const input = createVirtualInput();
  input.accept = `.json,${fileType}`;
  input.onchange = handleImport;
  input.click();
};

const processFile = (file: File): void => {
  const store = useStore();
  const reader = new FileReader();

  reader.onload = (e: ProgressEvent<FileReader>): void => {
    try {
      const json = JSON.parse(e.target?.result as string);
      store.$state = json.state;
    } catch {
      window.alert("Wrong JSON format!");
    }
  };

  reader.onerror = (): void => {
    window.alert("Error during project import!");
  };

  reader.readAsText(file);
};
