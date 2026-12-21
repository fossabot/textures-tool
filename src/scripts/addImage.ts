import { createVirtualInput } from "../helpers/virtualInput";
import { useStore } from "../store";

const AcceptedTypes = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/bmp",
  "image/tiff",
  "image/svg+xml",
];

export const addImage = (): void => {
  const handleFileUpload = (event: Event): void => {
    const input = event.target as HTMLInputElement;

    for (const file of Array.from(input.files ?? [])) {
      processFile(file);
    }

    input.remove();
  };

  const input = createVirtualInput(true);
  input.accept = AcceptedTypes.join(",");
  input.onchange = handleFileUpload;
  input.click();
};

export const fileDropped = (event: DragEvent): void => {
  const droppedFiles = event?.dataTransfer?.files ?? [];

  for (const file of [...droppedFiles]) {
    processFile(file);
  }
};

const processFile = (file: File): void => {
  // File validation (TODO)
  if (AcceptedTypes.findIndex((type) => type === file.type) === -1) {
    window.alert(`${file.name} format is not supported!`);
    return;
  }

  const store = useStore();
  const reader = new FileReader();

  reader.onload = (): void => {
    try {
      store.addImage({
        name: file.name ?? "image",
        type: file.type,
        size: file.size,
        width: 0,
        height: 0,
        data: String(reader.result),
      });
    } catch {
      window.alert(`Error decoding image: ${file.name}`);
    }
  };

  reader.onerror = (): void => {
    window.alert(`Error reading file: ${file.name}`);
  };

  reader.readAsDataURL(file);
};
