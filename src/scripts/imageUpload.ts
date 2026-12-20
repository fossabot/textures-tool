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

export const chooseImagesToUpload = () => {
  const handleFileUpload = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);

    files.forEach(addFile);
    input.remove();
  };

  const input = document.createElement("input");
  input.type = "file";
  input.accept = AcceptedTypes.join(",");
  input.multiple = true;
  input.onchange = handleFileUpload;
  const mount = document.querySelector("#temp-elements");
  mount?.appendChild(input);
  input.click();
};

export const fileDropped = (event: DragEvent) => {
  const droppedFiles = event?.dataTransfer?.files ?? [];
  [...droppedFiles].forEach(addFile);
};

const addFile = (file: File) => {
  // File validation (TODO)
  if (AcceptedTypes.findIndex((type) => type === file.type) === -1) {
    window.alert(`${file.name} format is not supported!`);
    return;
  }

  const store = useStore();
  const reader = new FileReader();

  reader.onload = () => {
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

  reader.onerror = () => {
    window.alert(`Error reading file: ${file.name}`);
  };

  reader.readAsDataURL(file);
};
