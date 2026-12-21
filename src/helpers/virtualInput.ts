export const createVirtualInput = (
  multiple: boolean = false,
): HTMLInputElement => {
  const input = document.createElement("input");
  input.type = "file";
  input.multiple = multiple;
  const mount = document.querySelector("#temp-elements");
  mount?.appendChild(input);

  return input;
};
